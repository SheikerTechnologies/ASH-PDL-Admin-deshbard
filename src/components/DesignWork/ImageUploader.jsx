import { useState, useRef } from 'react';
import { UploadCloud, Loader2 } from 'lucide-react';

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Upload failed');
  }

  const data = await res.json();
  return data.secure_url;
}

export default function ImageUploader({ onImageUploaded, triggerToast }) {
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      if (triggerToast) triggerToast('Please select a valid image file.');
      return;
    }

    setIsUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      onImageUploaded(url);
      if (triggerToast) triggerToast('Upload completed.');
    } catch (err) {
      if (triggerToast) triggerToast(err.message || 'Image upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-6 text-center flex flex-col items-center justify-center transition-all ${
        dragActive
          ? 'border-indigo-500 bg-indigo-500/5'
          : 'border-slate-800 hover:border-slate-700 bg-slate-950/30'
      }`}
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
    >
      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 mb-3 group-hover:text-indigo-400">
        {isUploading ? (
          <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
        ) : (
          <UploadCloud className="w-6 h-6 text-indigo-500" />
        )}
      </div>

      {isUploading ? (
        <div className="space-y-1">
          <p className="text-xs font-bold text-indigo-400">Analyzing photo layouts...</p>
          <p className="text-[10px] text-slate-500">Injecting premium rendering</p>
        </div>
      ) : (
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-slate-300">
            Drag and drop your image file here
          </p>
          <p className="text-[10px] text-slate-500">
            Supports JPEG, PNG, WEBP files up to 10MB
          </p>

          <div className="pt-2">
            <input
              type="file"
              accept="image/*"
              ref={inputRef}
              disabled={isUploading}
              onChange={(e) => handleFile(e.target.files[0])}
              className="hidden"
              id="design-file-upload"
            />
            <label
              htmlFor="design-file-upload"
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-750 text-[10px] font-bold rounded-lg transition-all cursor-pointer inline-block"
            >
              Select Local File
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
