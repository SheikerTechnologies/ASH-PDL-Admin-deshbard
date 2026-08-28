import { Image as ImageIcon, Images, Calendar, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from './utils';

export default function DesignCard({ design, onEdit, onDelete }) {
  const title = design?.title || 'Untitled Design';
  const description = design?.description || '';
  const images = Array.isArray(design?.images) ? design.images : [];
  const createdAt = design?.createdAt || design?.updatedAt || '';
  const designId = design?._id || design?.id;
  const coverImage = images[0] || '';

  return (
    <div className="bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-300 group flex flex-col justify-between">
      <div>
        <div className="relative aspect-video bg-slate-950 overflow-hidden">
          {coverImage ? (
            <img
              src={coverImage}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-700">
              <ImageIcon className="w-8 h-8" />
            </div>
          )}

          <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2 py-1 rounded-lg text-[10px] font-bold text-indigo-400 flex items-center gap-1">
            <Images className="w-3 h-3" />
            <span>{images.length} {images.length === 1 ? 'Photo' : 'Photos'}</span>
          </div>
        </div>

        <div className="p-5 space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
            <Calendar className="w-3.5 h-3.5 text-slate-600" />
            <span>{formatDate(createdAt)}</span>
          </div>

          <h3 className="text-sm font-bold text-slate-100 leading-snug group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>

          {description && (
            <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 pb-2">          {images.length > 1 && (
          <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none">
            {images.map((img, i) => (
              <div
                key={i}
                className="w-10 h-8 rounded-md overflow-hidden bg-slate-950 border border-slate-800/80 shrink-0"
              >
                {img ? (
                  <img
                    src={img}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="w-3 h-3 text-slate-700" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-5 pt-3 border-t border-slate-800/60 bg-slate-950/40 flex items-center justify-between gap-3">
        <span className="text-[10px] font-bold text-slate-500 font-mono">
          ID: {designId || 'N/A'}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(design)}
            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-indigo-400 rounded-lg border border-slate-800 transition-all cursor-pointer"
            title="Edit Design Details"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(design)}
            className="p-2 bg-slate-900 hover:bg-red-950/50 text-slate-500 hover:text-red-400 rounded-lg border border-slate-800 hover:border-red-900 transition-all cursor-pointer"
            title="Remove Design Post"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
