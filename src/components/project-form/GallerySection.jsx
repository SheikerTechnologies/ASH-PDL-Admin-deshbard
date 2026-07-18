import { Image, Trash2 } from 'lucide-react';
import FileUploader from './FileUploader';

export default function GallerySection({
  gallery, newGalleryImage, handleAddGalleryImage,
  setNewGalleryImage, removeGalleryImage
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <Image className="w-4 h-4 text-indigo-500" />
        <span>Gallery</span>
      </h3>
      <p className="text-[11px] text-slate-400">Upload multiple high-fidelity photos to show off the visual aesthetic of your property.</p>
      <FileUploader
        label="Add Image File to Gallery"
        value={newGalleryImage}
        onChange={(base64) => {
          if (base64) {
            handleAddGalleryImage(base64);
            setNewGalleryImage('');
          }
        }}
        id="gallery-file-input"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/40 border border-slate-850 p-3 rounded-xl">
        {gallery.map((url, idx) => (
          <div key={idx} className="h-20 rounded-lg overflow-hidden border border-slate-800 bg-slate-950 relative group">
            <img
              src={url}
              alt={`Gallery ${idx}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                type="button"
                onClick={() => removeGalleryImage(idx)}
                className="p-1 bg-red-650 hover:bg-red-500 text-white rounded transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
        {gallery.length === 0 && (
          <p className="text-slate-600 text-xs py-2 col-span-4 pl-1">No custom gallery assets added yet.</p>
        )}
      </div>
    </div>
  );
}
