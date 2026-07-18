import { useState, useRef } from 'react';

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export default function FileUploader({ label, value, onChange, id }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const uploadToCloudinary = async (file) => {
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
  };

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }

    setUploading(true);

    try {
      const url = await uploadToCloudinary(file);
      onChange(url);
    } catch (err) {
      alert(err.message || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-slate-300 text-xs font-semibold">{label}</label>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); if (!uploading) handleFile(e.dataTransfer.files[0]); }}
        className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-colors text-center relative min-h-[96px] ${
          dragging ? 'border-indigo-500 bg-indigo-950/10' : 'border-slate-850 bg-slate-950 hover:bg-slate-900/50'
        }`}
      >
        <input
          type="file"
          accept="image/*"
          id={id}
          ref={inputRef}
          disabled={uploading}
          onChange={(e) => handleFile(e.target.files[0])}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10 disabled:cursor-not-allowed"
        />

        {uploading ? (
          <div className="flex items-center gap-3 select-none pointer-events-none">
            <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-indigo-400 font-semibold">Uploading...</p>
          </div>
        ) : value ? (
          <div className="flex items-center gap-3 w-full pointer-events-none">
            <img src={value} alt="Preview" className="w-12 h-12 object-cover rounded-lg border border-slate-800" />
            <div className="text-left min-w-0 flex-1">
              <p className="text-[10px] text-indigo-400 font-bold uppercase font-mono">Image Loaded</p>
              <p className="text-[9px] text-slate-500 truncate font-mono">Cloudinary URL</p>
              <button
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); onChange(''); }}
                className="text-[9px] text-rose-400 font-bold hover:underline mt-1 cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-1 select-none pointer-events-none">
            <p className="text-xs text-slate-400 font-semibold">Drag & Drop Image Here</p>
            <p className="text-[10px] text-slate-600 font-medium">or click to upload file</p>
          </div>
        )}
      </div>
    </div>
  );
}
