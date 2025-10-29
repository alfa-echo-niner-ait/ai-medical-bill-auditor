
import React, { useCallback, useState } from 'react';
import { UploadCloudIcon } from './IconComponents';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Upload Your Medical Bill</h2>
      <p className="text-md sm:text-lg text-text-secondary mb-8">Let AI help you find billing errors and save money.</p>
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 sm:p-12 transition-all duration-300 ${isDragging ? 'border-primary bg-blue-50' : 'border-medium-gray bg-white'}`}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
        />
        <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer">
          <UploadCloudIcon className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 transition-colors duration-300 ${isDragging ? 'text-primary' : 'text-dark-gray'}`} />
          <p className="text-lg font-semibold text-text-primary">
            <span className="text-primary">Click to upload</span> or drag and drop
          </p>
          <p className="text-sm text-text-secondary mt-1">PNG, JPG, or WEBP (max. 10MB)</p>
        </label>
      </div>
      <div className="mt-8 text-sm text-text-secondary bg-secondary p-4 rounded-lg">
        <p>
          <strong>Privacy Guaranteed:</strong> Your documents are processed securely and are never stored.
        </p>
      </div>
    </div>
  );
};

export default FileUpload;
