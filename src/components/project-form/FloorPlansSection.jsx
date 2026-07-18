import { BedDouble, Trash2 } from 'lucide-react';
import FileUploader from './FileUploader';

export default function FloorPlansSection({
  floorPlans, planTitle, setPlanTitle, planImage, setPlanImage,
  planSize, setPlanSize, planBedrooms, setPlanBedrooms,
  planBathrooms, setPlanBathrooms, planBalcony, setPlanBalcony,
  planPrice, setPlanPrice, planStatus, setPlanStatus,
  addFloorPlan, removeFloorPlan
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <BedDouble className="w-4 h-4 text-indigo-500" />
        <span>Floor Plans</span>
      </h3>
      <p className="text-[11px] text-slate-400">Add detailed floor maps and specific layout configurations (e.g., Duplex, Studio, Penthouse).</p>
      <div className="bg-slate-950/50 border border-slate-850 p-4 rounded-xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Suite / Plan Title</label>
            <input
              type="text"
              placeholder="e.g. Type A Premium"
              value={planTitle}
              onChange={(e) => setPlanTitle(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Size (sqft)</label>
            <input
              type="number"
              value={planSize}
              onChange={(e) => setPlanSize(Number(e.target.value))}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Price (BDT)</label>
            <input
              type="number"
              value={planPrice}
              onChange={(e) => setPlanPrice(Number(e.target.value))}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs font-mono"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Bedrooms</label>
            <input
              type="number"
              value={planBedrooms}
              onChange={(e) => setPlanBedrooms(Number(e.target.value))}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Bathrooms</label>
            <input
              type="number"
              value={planBathrooms}
              onChange={(e) => setPlanBathrooms(Number(e.target.value))}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Balcony</label>
            <input
              type="number"
              value={planBalcony}
              onChange={(e) => setPlanBalcony(Number(e.target.value))}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-[11px] font-semibold mb-1.5">Status</label>
            <select
              value={planStatus}
              onChange={(e) => setPlanStatus(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-white rounded-lg focus:outline-none text-xs cursor-pointer"
            >
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Sold">Sold</option>
            </select>
          </div>
        </div>
        <FileUploader
          label="Floor Plan Image (Upload Layout Photo) *"
          value={planImage}
          onChange={setPlanImage}
          id="planImage-file-input"
        />
        <button
          type="button"
          onClick={addFloorPlan}
          className="w-full py-2 bg-slate-800 hover:bg-slate-750 text-indigo-400 text-xs font-bold rounded-lg border border-slate-700 transition-colors cursor-pointer"
        >
          + Add Plan
        </button>
      </div>
      <div className="space-y-2.5">
        {floorPlans.map((plan) => (
          <div key={plan.id} className="flex items-center justify-between p-3 bg-slate-950/40 border border-slate-850 rounded-xl">
            <div className="flex items-center gap-3 min-w-0">
              {plan.image && (
                <img src={plan.image} alt={plan.title} className="w-10 h-10 object-cover rounded border border-slate-800 shrink-0" />
              )}
              <div className="min-w-0">
                <h6 className="text-xs font-bold text-slate-200 truncate">{plan.title}</h6>
                <p className="text-[10px] text-slate-500">
                  {plan.size} sqft | {plan.bedrooms} beds | {plan.bathrooms} baths | {plan.status}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => removeFloorPlan(plan.id)}
              className="p-1.5 text-slate-400 hover:text-rose-400 rounded transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {floorPlans.length === 0 && (
          <p className="text-slate-650 text-xs pl-1">No structural floor plans configured yet.</p>
        )}
      </div>
    </div>
  );
}
