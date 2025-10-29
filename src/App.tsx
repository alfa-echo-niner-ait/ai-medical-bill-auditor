import "./App.css";
import { AppState } from "./types";
import type { AuditFinding } from "./types";
import Spinner from "./components/Spinner";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Button } from "./components/ui/button";
import FileUpload from "./components/FileUpload";
import React, { useState, useCallback } from "react";
import AuditResults from "./components/AuditResults";
import { auditMedicalBill } from "./services/geminiService";
import { AlertTriangleIcon } from "./components/IconComponents";
import { Card } from "./components/ui/card";

const App: React.FC = () => {
	const [appState, setAppState] = useState<AppState>(AppState.INITIAL);
	const [uploadedFile, setUploadedFile] = useState<File | null>(null);
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);
	const [auditFindings, setAuditFindings] = useState<AuditFinding[]>([]);
	const [error, setError] = useState<string | null>(null);

	const handleFileSelect = (file: File) => {
		setUploadedFile(file);
		setPreviewUrl(URL.createObjectURL(file));
		setAppState(AppState.FILE_UPLOADED);
	};

	const handleAudit = useCallback(async () => {
		if (!uploadedFile) return;

		setAppState(AppState.AUDITING);
		setError(null);

		try {
			const results = await auditMedicalBill(uploadedFile);
			setAuditFindings(results);
			setAppState(AppState.RESULTS);
		} catch (err) {
			console.error(err);
			setError(
				err instanceof Error
					? err.message
					: "An unknown error occurred during the audit."
			);
			setAppState(AppState.ERROR);
		}
	}, [uploadedFile]);

	const handleReset = () => {
		setAppState(AppState.INITIAL);
		setUploadedFile(null);
		if (previewUrl) {
			URL.revokeObjectURL(previewUrl);
		}
		setPreviewUrl(null);
		setAuditFindings([]);
		setError(null);
	};

	const renderContent = () => {
		switch (appState) {
			case AppState.INITIAL:
				return <FileUpload onFileSelect={handleFileSelect} />;

			case AppState.FILE_UPLOADED:
				return (
					<div className="text-center">
						{previewUrl && (
							<div className="mb-6">
								<img
									src={previewUrl}
									alt="Medical bill preview"
									className="max-w-md mx-auto rounded-lg shadow-lg max-h-[50vh] object-contain"
								/>
							</div>
						)}
						<h2 className="text-xl font-semibold text-text-primary mb-2">
							Your bill is ready for audit.
						</h2>
						<p className="text-text-secondary mb-6">
							Review the document below. You can start the audit or choose a
							different file.
						</p>
						<div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
							<Button
								onClick={handleReset}
								variant="secondary"
							>
								Change File
							</Button>
							<Button
								onClick={handleAudit}
							>
								Start Audit
							</Button>
						</div>
					</div>
				);

			case AppState.AUDITING:
				return (
					<div className="text-center flex flex-col items-center">
						<Spinner />
						<h2 className="text-xl font-semibold text-text-primary mt-4">
							Auditing Your Bill...
						</h2>
						<p className="text-text-secondary">
							Our AI is performing a line-by-line analysis. This may take a
							moment.
						</p>
						{previewUrl && (
							<div className="mt-8 opacity-50">
								<img
									src={previewUrl}
									alt="Medical bill preview"
									className="max-w-md mx-auto rounded-lg shadow-lg max-h-[50vh] object-contain"
								/>
							</div>
						)}
					</div>
				);

			case AppState.RESULTS:
				return (
					<AuditResults
						findings={auditFindings}
						previewUrl={previewUrl}
						onReset={handleReset}
					/>
				);

			case AppState.ERROR:
				return (
					<div className="text-center bg-red-50 border border-red-200 p-8 rounded-lg">
						<div className="flex justify-center mb-4">
							<AlertTriangleIcon className="w-12 h-12 text-danger" />
						</div>
						<h2 className="text-xl font-semibold text-danger mb-2">
							Audit Failed
						</h2>
						<p className="text-text-secondary mb-6">{error}</p>
						<Button
							onClick={handleReset}
							variant="destructive"
						>
							Try Again
						</Button>
					</div>
				);

			default:
				return null;
		}
	};

	return (
		<div className="min-h-screen bg-secondary flex flex-col items-center p-4 sm:p-6 lg:p-8">
			<Header />
			<main className="w-full max-w-5xl mt-8">
				<Card className="rounded-xl shadow-2xl p-6 sm:p-10 transition-all duration-500">
					{renderContent()}
				</Card>
			</main>
			<Footer />
		</div>
	);
};

export default App;
