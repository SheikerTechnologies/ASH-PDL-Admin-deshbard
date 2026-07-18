import { Plus, Trash2 } from 'lucide-react';

export default function FeaturesSection({
  features, newFeature, setNewFeature, addFeature, removeFeature
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <Plus className="w-4 h-4 text-indigo-500" />
        <span>Features</span>
      </h3>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="e.g. Rooftop Swimming Pool"
          value={newFeature}
          onChange={(e) => setNewFeature(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addFeature();
            }
          }}
          className="flex-1 px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
        />
        <button
          type="button"
          onClick={addFeature}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-indigo-400 font-bold text-xs rounded-xl border border-slate-700 transition-colors cursor-pointer"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2 bg-slate-950/50 border border-slate-850 p-3 rounded-xl min-h-[48px] items-center">
        {features.map((feat, idx) => (
          <span
            key={idx}
            className="text-[10px] font-bold bg-slate-800 text-slate-200 pl-2.5 pr-1.5 py-1 rounded-lg flex items-center gap-1 border border-slate-750"
          >
            <span>{feat}</span>
            <button
              type="button"
              onClick={() => removeFeature(idx)}
              className="p-0.5 text-slate-400 hover:text-red-400 rounded"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
        {features.length === 0 && (
          <p className="text-slate-650 text-xs">No amenities added.</p>
        )}
      </div>
    </div>
  );
}
