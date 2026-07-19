import { Image as ImageIcon, X } from 'lucide-react';
import ConfirmDialog from '../ConfirmDialog';

export default function ImageGallery({
  images,
  onRemoveImage,
  onClearAll,
  clearConfirmActive,
  setClearConfirmActive,
}) {
  return (
    <div className="space-y-2.5 pt-2">
      <div className="flex items-center justify-between">
        <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
          Connected Image Gallery List ({images.length} {images.length === 1 ? 'image' : 'images'} added)
        </span>
        {images.length > 0 && (
          <button
            type="button"
            onClick={() => setClearConfirmActive(true)}
            className="text-[10px] font-bold text-red-500 hover:text-red-400"
          >
            Clear All
          </button>
        )}
      </div>

      {images.length === 0 ? (
        <div className="py-8 text-center bg-slate-950/20 border border-slate-850 border-dashed rounded-xl">
          <ImageIcon className="w-6 h-6 text-slate-750 mx-auto mb-2" />
          <span className="text-[11px] text-slate-500">Your visual gallery is currently empty. Attach images above!</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {images.map((imgUrl, index) => (
            <div
              key={index}
              className="group relative aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800"
            >
              <img
                src={imgUrl}
                alt={`Uploaded sequence ${index + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {index === 0 && (
                <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-indigo-500 text-slate-950 rounded-md text-[8px] font-extrabold uppercase">
                  Primary
                </div>
              )}

              <div className="absolute bottom-1.5 left-1.5 bg-slate-950/70 border border-slate-850 px-1 rounded text-[8px] font-bold text-slate-300">
                #{index + 1}
              </div>

              <button
                type="button"
                onClick={() => onRemoveImage(index)}
                className="absolute inset-0 bg-red-950/80 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-red-400 cursor-pointer"
                title="Remove Photo"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={clearConfirmActive}
        title="Clear Photo Sequence?"
        message="Are you sure you want to clear all images from the current design layout? You will need to re-add or upload images manually."
        onConfirm={() => {
          onClearAll();
          setClearConfirmActive(false);
        }}
        onCancel={() => setClearConfirmActive(false)}
      />
    </div>
  );
}
