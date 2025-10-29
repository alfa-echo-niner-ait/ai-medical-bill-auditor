
import React from 'react';
import type { AuditFinding } from '../types';
import { AlertTriangleIcon, CheckCircleIcon, LightbulbIcon, ClipboardListIcon } from './IconComponents';

interface AuditResultsProps {
  findings: AuditFinding[];
  previewUrl: string | null;
  onReset: () => void;
}

const FindingCard: React.FC<{ finding: AuditFinding }> = ({ finding }) => {
    return (
        <div className="bg-white rounded-lg shadow-md border border-medium-gray overflow-hidden mb-6 transition-all duration-300 hover:shadow-xl hover:border-primary">
            <div className="p-6">
                <div className="flex items-start sm:items-center flex-col sm:flex-row mb-4">
                    <ClipboardListIcon className="w-8 h-8 text-primary mr-4 mb-2 sm:mb-0 shrink-0" />
                    <h3 className="text-lg font-semibold text-text-primary grow break-all">{finding.lineItem}</h3>
                </div>

                <div className="mb-4 pl-0 sm:pl-12">
                    <div className="flex items-start">
                        <AlertTriangleIcon className="w-5 h-5 text-red-500 mr-3 mt-1 shrink-0" />
                        <div>
                            <p className="font-semibold text-red-600">Potential Issue: {finding.potentialIssue}</p>
                            <p className="text-text-secondary text-sm mt-1">{finding.explanation}</p>
                        </div>
                    </div>
                </div>
                
                <div className="pl-0 sm:pl-12">
                    <div className="flex items-start">
                        <LightbulbIcon className="w-5 h-5 text-yellow-500 mr-3 mt-1 shrink-0" />
                        <div>
                            <p className="font-semibold text-yellow-700">Recommendation</p>
                            <p className="text-text-secondary text-sm mt-1">{finding.recommendation}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};

const AuditResults: React.FC<AuditResultsProps> = ({ findings, previewUrl, onReset }) => {
  const hasFindings = findings && findings.length > 0;

  return (
    <div className="w-full">
        <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-text-primary">Audit Complete</h2>
            <p className="text-lg text-text-secondary mt-2">
                {hasFindings ? `We found ${findings.length} potential issue(s) on your bill.` : 'Good news! We didn\'t find any common billing errors.'}
            </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Your Bill</h3>
                {previewUrl && (
                    <img src={previewUrl} alt="Medical bill" className="rounded-lg shadow-lg w-full" />
                )}
            </div>
            <div className="lg:col-span-2">
                 <h3 className="text-xl font-semibold text-text-primary mb-4">Audit Findings</h3>
                 {hasFindings ? (
                     <div>
                        {findings.map((finding, index) => (
                           <FindingCard key={index} finding={finding} />
                        ))}
                    </div>
                 ) : (
                    <div className="bg-green-50 border-l-4 border-accent p-6 rounded-r-lg text-center">
                        <CheckCircleIcon className="w-16 h-16 text-accent mx-auto mb-4" />
                        <h4 className="text-lg font-semibold text-green-800">No Issues Detected</h4>
                        <p className="text-green-700 mt-2">Based on our analysis, your bill appears to be free of common errors. If you still have concerns, we recommend contacting your provider directly.</p>
                    </div>
                 )}
            </div>
        </div>
        <div className="text-center mt-12">
            <button
              onClick={onReset}
              className="px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-focus transition-all"
            >
              Audit Another Bill
            </button>
        </div>
    </div>
  );
};

export default AuditResults;
