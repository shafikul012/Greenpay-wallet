import React, { useState, useRef } from 'react';
import { CheckCircle, ErrorCircle } from './common/Icons';

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

interface KycUploadProps {
  documentName: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const KycUpload: React.FC<KycUploadProps> = ({ documentName, Icon }) => {
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Basic file validation
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      setError('File size cannot exceed 5MB.');
      setStatus('error');
      setFileName(file.name);
      return;
    }

    if (!['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)) {
      setError('Invalid file type. Please upload a JPG, PNG, or PDF.');
      setStatus('error');
      setFileName(file.name);
      return;
    }

    setStatus('uploading');
    setFileName(file.name);
    setError(null);

    // Simulate upload delay
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  const handleUploadClick = () => {
    // Reset state before opening file dialog
    setStatus('idle');
    setFileName(null);
    setError(null);
    fileInputRef.current?.click();
  };

  const getStatusUI = () => {
    switch (status) {
      case 'uploading':
        return (
          <div className="flex items-center gap-2 text-yellow-400">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-sm font-medium">Uploading...</span>
          </div>
        );
      case 'success':
        return (
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm font-medium truncate" title={fileName ?? ''}>{fileName}</span>
          </div>
        );
      case 'error':
        return (
          <div className="flex flex-col items-end text-right">
             <div className="flex items-center gap-2 text-red-400">
                <ErrorCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Upload Failed</span>
             </div>
             <p className="text-xs text-red-500/80 truncate" title={error ?? ''}>{error}</p>
          </div>
        );
      case 'idle':
      default:
        return (
          <button
            onClick={handleUploadClick}
            className="bg-gray-700 text-gray-200 font-semibold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors text-sm"
          >
            Upload Document
          </button>
        );
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
      <div className="flex items-center gap-3">
        <div className="bg-gray-700 p-2 rounded-lg">
          <Icon className="w-6 h-6 text-gray-300" />
        </div>
        <div>
          <p className="font-semibold text-white">{documentName}</p>
          <p className="text-xs text-gray-500">JPG, PNG, PDF. Max 5MB</p>
        </div>
      </div>
      <div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/jpeg,image/png,application/pdf"
        />
        {getStatusUI()}
      </div>
    </div>
  );
};

export default KycUpload;
