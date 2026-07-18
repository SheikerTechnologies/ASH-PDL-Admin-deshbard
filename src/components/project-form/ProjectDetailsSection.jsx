import { ClipboardList } from 'lucide-react';

export default function ProjectDetailsSection({
  title, setTitle, slug, projectCode, setProjectCode, status, setStatus, developer, setDeveloper
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <ClipboardList className="w-4 h-4 text-indigo-500" />
        <span>Project Details</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-2">
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Project Title *</label>
          <input
            type="text"
            required
            placeholder="e.g. Lakeside Majestic Towers"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Project Code *</label>
          <input
            type="text"
            required
            placeholder="e.g. LMT-404"
            value={projectCode}
            onChange={(e) => setProjectCode(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs font-mono"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs cursor-pointer"
          >
            <option value="Upcoming">Upcoming</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Developer *</label>
          <input
            type="text"
            required
            placeholder="e.g. Apex Holdings Ltd"
            value={developer}
            onChange={(e) => setDeveloper(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Slug (Auto-generated)</label>
          <input
            type="text"
            placeholder="lakeside-majestic-towers"
            value={slug}
            readOnly
            className="w-full px-3.5 py-2 bg-slate-950/50 border border-slate-850 text-slate-400 rounded-xl focus:outline-none text-xs font-mono"
          />
        </div>
      </div>
    </div>
  );
}
