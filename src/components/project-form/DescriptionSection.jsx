import { ClipboardList } from 'lucide-react';

export default function DescriptionSection({ shortDescription, setShortDescription, description, setDescription }) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <ClipboardList className="w-4 h-4 text-indigo-500" />
        <span>Description</span>
      </h3>
      <div>
        <label className="block text-slate-300 text-xs font-semibold mb-1.5">Short Description</label>
        <input
          type="text"
          placeholder="High-rise signature suites overlooking the park."
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
        />
      </div>
      <div>
        <label className="block text-slate-300 text-xs font-semibold mb-1.5">Full Description</label>
        <textarea
          rows={4}
          placeholder="Detailed property layout, specs, construction milestones..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs leading-normal"
        />
      </div>
    </div>
  );
}
