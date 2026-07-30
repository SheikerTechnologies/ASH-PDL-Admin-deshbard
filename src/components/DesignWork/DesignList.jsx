import { Plus, Images } from 'lucide-react';
import DesignCard from './DesignCard';
import EmptyState from './EmptyState';

export default function DesignList({ designs, isLoading, onAddNew, onEdit, onDelete }) {
  const safeDesigns = Array.isArray(designs) ? designs : [];
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/60 p-6 border border-slate-800 rounded-2xl">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
            <Images className="w-5 h-5 text-indigo-400" />
            <span>Our Design Work Portfolio</span>
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Display and manage high-quality design sequences. Upload multiple beautiful images to showcase visual renderings, blueprint layouts, and interior concepts.
          </p>
        </div>
        <button
          type="button"
          onClick={onAddNew}
          className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/10 transition-all cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create Design Post</span>
        </button>
      </div>

      {isLoading ? (
        <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl py-20 px-4 text-center">
          <p className="text-sm text-slate-400">Loading designs...</p>
        </div>
      ) : safeDesigns.length === 0 ? (
        <EmptyState
          title="No Design Portfolios Uploaded"
          message='Click "Create Design Post" above to upload your first architectural display containing gorgeous multiple image sliders!'
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safeDesigns.map((design) => (
            <DesignCard
              key={design?._id || design?.id || Math.random()}
              design={design}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
