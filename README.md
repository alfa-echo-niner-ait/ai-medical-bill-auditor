# AI Medical Bill Auditor

A demo web application designed to help users identify potential errors in their medical bills. By leveraging the power of Google's Gemini Pro Vision model, this tool automates the tedious process of line-by-line auditing, making it easier to spot inaccuracies and prevent financial losses.

![Home Screen](/screenshots/home.png)

## Key Features

-   **📄 Easy Bill Upload**: Simple drag-and-drop or file selection interface for uploading medical bill images (PNG, JPG, WEBP).
-   **🤖 AI-Powered Analysis**: Utilizes the Gemini multi-modal capabilities to read and understand the content of the uploaded bill.
-   **✨ Detailed Findings**: Provides a clear, card-based summary of potential billing errors, including the specific line item, the nature of the issue, a simple explanation, and an actionable recommendation.
-   **✅ Clean Bill of Health**: If no errors are found, the app provides positive confirmation and peace of mind.
-   **🔒 Privacy First**: Your documents are processed securely for the audit and are never stored on a server.
-   **📱 Responsive Design**: A clean, modern, and fully responsive interface built with Tailwind CSS.

![Home Screen](/screenshots/audit.png)

## How It Works

The user's journey is straightforward:

1.  **Upload**: The user uploads an image of their medical bill.
2.  **Preview**: The application displays a preview of the bill and prompts the user to start the audit.
3.  **Audit**: Upon confirmation, the app sends the image to the Gemini API with a specialized prompt asking it to act as an expert medical bill auditor.
4.  **Analyze**: Gemini analyzes the image, identifies potential errors based on common issues like duplicate charges or incorrect codes, and structures its findings into a predefined JSON format.
5.  **Display**: The application receives the structured data from the API and displays the results in an easy-to-understand format, separating the bill preview from the list of findings.

## Technology Stack

-   **Frontend**: React, TypeScript
-   **Styling**: Tailwind CSS, Shadcn UI Components
-   **AI Model**: Google Gemini API (`@google/genai`)

## Project Structure

The codebase is organized into logical directories for components, services, and types, ensuring maintainability and scalability.

```
/
├── public/
├── src/
│   ├── components/
│   │   ├── AuditResults.tsx     # Displays the final audit report
│   │   ├── FileUpload.tsx       # Handles the file upload UI and logic
│   │   ├── IconComponents.tsx   # SVG icons used throughout the app
│   │   ├── Layout.tsx           # Contains header/footer components
│   │   └── Spinner.tsx          # A simple loading spinner
│   ├── services/
│   │   └── geminiService.ts     # Handles all communication with the Gemini API
│   ├── types.ts                 # TypeScript interfaces and enums
│   ├── App.tsx                  # Main application component, manages state
│   └── index.tsx                # Entry point for the React application
├── .gitignore
├── index.html
├── metadata.json
├── package.json
└── README.md
```

## Data Flow

The following diagram illustrates the flow of data from the user's action to the final result display.

```mermaid
sequenceDiagram
    participant User
    participant FileUploadUI as "FileUpload.tsx"
    participant App as "App.tsx"
    participant GeminiService as "geminiService.ts"
    participant GeminiAPI as "Google Gemini API"

    User->>+FileUploadUI: Selects or drops an image file
    FileUploadUI->>+App: onFileSelect(file)
    App->>App: Updates state with file and preview URL
    App-->>-FileUploadUI: Renders preview & "Start Audit" button

    User->>+App: Clicks "Start Audit"
    App->>App: Sets application state to "AUDITING"
    App->>+GeminiService: auditMedicalBill(file)
    GeminiService->>GeminiService: Convert file to Base64
    GeminiService->>+GeminiAPI: generateContent(prompt, image, schema)
    GeminiAPI-->>-GeminiService: Returns structured JSON with findings
    GeminiService-->>-App: Returns parsed findings array
    App->>App: Sets state to "RESULTS" with findings
    App-->>User: Renders AuditResults.tsx with detailed findings
```

## Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/alfa-echo-niner-ait/ai-medical-bill-auditor.git
    cd ai-medical-bill-auditor
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up your API Key:**
    The application requires a Google Gemini API key. You must have it available as an environment variable named `VITE_GEMINI_API_KEY`. The `geminiService.ts` file is already configured to use `import.meta.env.VITE_GEMINI_API_KEY`.

4.  **Run the application:**
    ```bash
    npm run dev
    ```
    This will start the development server, and you can view the application in your browser.

## Disclaimer

This tool is for informational purposes only and does not constitute financial or medical advice. The AI-generated audit is based on common billing errors and may not be exhaustive or entirely accurate. Always consult with your healthcare provider and insurance company for any billing concerns.

## Project by:

- **Ayub Ali Emon**
- *emon@sdust.edu.cn*
- License: *MIT*
