import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';

export default function UploadStep({ onImageUploaded }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const processFile = (file) => {
    if (!file) return;

    // Validate type
    if (!file.type.startsWith('image/')) {
      setError('Invalid file format. Please upload an image (JPG, PNG, or WEBP).');
      return;
    }

    // Validate size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size is too large. Max size allowed is 10MB.');
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageUploaded(e.target.result);
    };
    reader.onerror = () => {
      setError('Error reading file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const loadDemo = async (e) => {
    e.stopPropagation(); // Prevent file selector click
    setError(null);
    try {
      const response = await fetch('http://localhost:5001/api/demo-image');
      if (!response.ok) throw new Error('Backend demo image endpoint failed.');
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageUploaded(e.target.result);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      setError('Failed to load sample portrait. Please check that the backend is running on http://localhost:5001');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto step-enter">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Upload Portrait Photo</h2>
        <p className="text-slate-400 mt-2 text-sm">
          Upload a clear front-facing portrait photo. Front-facing studio photos work best.
        </p>
      </div>

      <div
        className={`glass-panel p-8 text-center cursor-pointer transition-all duration-300 relative border-2 ${
          isDragActive 
            ? 'border-studio-500 bg-studio-500/5 ring-4 ring-studio-500/10' 
            : 'border-slate-800 border-dashed hover:border-slate-700 hover:bg-slate-800/20'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />

        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-inner text-slate-400 group-hover:text-studio-400 transition-colors">
            <UploadCloud className="w-10 h-10 stroke-[1.5] text-slate-400" />
          </div>
          
          <h3 className="text-lg font-semibold text-slate-200">
            Drag & drop your image here
          </h3>
          <p className="text-sm text-slate-500 mt-2">
            or click to browse from files
          </p>

          <div className="flex items-center gap-4 mt-8 text-xs text-slate-500 bg-slate-950/40 px-4 py-2.5 rounded-full border border-slate-900">
            <span className="flex items-center gap-1.5"><ImageIcon className="w-3.5 h-3.5" /> JPEG, PNG, WEBP</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <span>Up to 10MB</span>
          </div>

          <button
            type="button"
            onClick={loadDemo}
            className="mt-6 px-5 py-2.5 bg-slate-900/80 hover:bg-slate-900 border border-slate-850 hover:border-studio-500 text-studio-400 hover:text-studio-300 text-xs font-bold rounded-xl flex items-center gap-2 transition-all shadow-inner pointer-events-auto"
          >
            ⚡ Load Sample Portrait (One-Click Test)
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-6 flex items-center gap-3 bg-red-950/30 border border-red-900/50 text-red-400 px-5 py-4 rounded-2xl animate-fade-in text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
