
import { GoogleGenAI, Type } from "@google/genai";
import type { AuditFinding } from "../types";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = (reader.result as string).split(',')[1];
      resolve(result);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const auditMedicalBill = async (file: File): Promise<AuditFinding[]> => {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

	if (!API_KEY) {
		throw new Error("VITE_GEMINI_API_KEY environment variable is not set");
	}

	const ai = new GoogleGenAI({ apiKey: API_KEY });

  const base64Data = await fileToBase64(file);
  const mimeType = file.type;

  const prompt = `
    You are an expert medical billing auditor with years of experience. Your task is to perform a meticulous line-by-line audit of the provided medical bill image.
    
    Instructions:
    1.  Analyze every single line item on the bill.
    2.  Identify all potential billing errors. Common errors include, but are not limited to:
        - Duplicate charges for the same service or item.
        - Incorrect CPT codes for the service described.
        - "Unbundling" of services that should be billed under a single, comprehensive code.
        - Charges for services or medications that were not actually administered.
        - Incorrect quantities or dosages.
        - Billing for a more expensive service than what was provided ("upcoding").
    3.  For each potential error you find, create a separate entry.
    4.  If no errors are found, return an empty array.
  `;
  
  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        lineItem: {
          type: Type.STRING,
          description: 'The exact text of the line item from the bill that has a potential error.',
        },
        potentialIssue: {
          type: Type.STRING,
          description: 'A concise description of the potential billing error (e.g., "Duplicate Charge", "Potential Upcoding").',
        },
        explanation: {
          type: Type.STRING,
          description: 'A clear, simple explanation of why this is a potential error and what it means.',
        },
        recommendation: {
          type: Type.STRING,
          description: 'A specific, actionable next step for the user (e.g., "Contact your provider\'s billing department to question this charge.").',
        },
      },
      required: ["lineItem", "potentialIssue", "explanation", "recommendation"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType,
              data: base64Data,
            },
          },
        ],
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.2,
      }
    });
    
    // Safely handle possible undefined response.text
    const jsonString = response?.text?.trim() ?? '';
    if (!jsonString) {
        return [];
    }

    try {
      const parsedResponse: AuditFinding[] = JSON.parse(jsonString);
      return parsedResponse;
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError, "response text:", jsonString);
      return [];
    }

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get a valid response from the AI auditor. The service may be busy or the document couldn't be processed.");
  }
};
