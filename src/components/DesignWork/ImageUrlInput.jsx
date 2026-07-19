import { useState } from 'react';
import { Plus } from 'lucide-react';
import { isValidUrl } from './utils';

export default function ImageUrlInput({ onAddUrl, triggerToast }) {
  const [newImageUrl, setNewImageUrl] = useState('');

  const handleAddUrl = () => {
    const url = newImageUrl.trim();
    if (!url) return;
    if (!isValidUrl(url)) {
      if (triggerToast) triggerToast('Please enter a valid HTTP or HTTPS image URL.');
      return;
    }
    onAddUrl(url);
    setNewImageUrl('');
    if (triggerToast) triggerToast('Image link added to gallery.');
  };

  return (
    <div className="bg-slate-950/30 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2">
        <span className="block text-xs font-bold text-slate-300">Or Paste Direct Image Link</span>
        <p className="text-[10px] text-slate-500 leading-normal">
          Have images hosted online on Unsplash, Pinterest, Imgur, or cloud buckets? Simply paste the direct image path URL link address below to add it immediately.
        </p>
      </div>

      <div className="space-y-2">
        <input
          type="url"
          placeholder="https://images.unsplash.com/photo-..."
          value={newImageUrl}
          onChange={(e) => setNewImageUrl(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder:text-slate-700 focus:outline-none transition-all font-mono"
        />
        <button
          type="button"
          onClick={handleAddUrl}
          className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-indigo-400 hover:text-indigo-300 text-xs font-bold rounded-xl border border-slate-800 hover:border-slate-750 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Photo Link</span>
        </button>
      </div>
    </div>
  );
}
