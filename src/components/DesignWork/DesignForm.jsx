import { useState, useEffect } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import ImageUploader from './ImageUploader';
import ImageUrlInput from './ImageUrlInput';
import ImageGallery from './ImageGallery';
import { validateDesignForm } from './utils';

export default function DesignForm({ editingDesign, onSubmit, onCancel, triggerToast, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [clearConfirmActive, setClearConfirmActive] = useState(false);

  useEffect(() => {
    if (editingDesign) {
      setTitle(editingDesign.title || '');
      setDescription(editingDesign.description || '');
      setImages(editingDesign.images || []);
    } else {
      setTitle('');
      setDescription('');
      setImages([]);
    }
  }, [editingDesign]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validateDesignForm({ title, images });
    if (error) {
      if (triggerToast) triggerToast(error);
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      images,
    });
  };

  const handleImageUploaded = (url) => {
    setImages((prev) => [...prev, url]);
  };

  const handleImageUrlAdd = (url) => {
    setImages((prev) => [...prev, url]);
  };

  const handleRemoveImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleClearAll = () => {
    setImages([]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl animate-fade-in">
      <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950/50">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h3 className="text-md font-bold text-slate-100">
              {editingDesign ? `Edit "${editingDesign.title}"` : 'Create New Design Portfolio'}
            </h3>
            <p className="text-[11px] text-slate-500">
              Fill in details, select layouts, and attach multiple gorgeous visual showcases
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
              Design Project Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Minimalist Japandi Living Room, Brutalist Sunroom Oasis"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-650 focus:outline-none transition-all font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
              Design Description
            </label>
            <textarea
              rows={3}
              placeholder="e.g. A serene blend of Japanese minimalism and Scandinavian warmth..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-650 focus:outline-none transition-all font-medium leading-relaxed"
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-800/60">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
              Attach Images & Sliders <span className="text-red-400">*</span>
            </label>
            <p className="text-[11px] text-slate-500 mt-0.5">
              You can specify one or multiple image paths/URLs, or use the instant drag-and-drop simulated file uploader.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <ImageUploader onImageUploaded={handleImageUploaded} triggerToast={triggerToast} />
            <ImageUrlInput onAddUrl={handleImageUrlAdd} triggerToast={triggerToast} />
          </div>

          <ImageGallery
            images={images}
            onRemoveImage={handleRemoveImage}
            onClearAll={handleClearAll}
            clearConfirmActive={clearConfirmActive}
            setClearConfirmActive={setClearConfirmActive}
          />
        </div>

        <div className="pt-6 border-t border-slate-800/60 flex items-center justify-end gap-3 bg-slate-950/20 p-6 -mx-6 -mb-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-slate-200 text-xs font-bold rounded-xl border border-slate-800 transition-all cursor-pointer"
          >
            Cancel & Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/10 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>{editingDesign ? 'Save Changes' : 'Publish Design Work'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
