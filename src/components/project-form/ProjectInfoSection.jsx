import { MapPin } from 'lucide-react';

export default function ProjectInfoSection({
  completionDate, setCompletionDate, landArea, setLandArea,
  buildingHeight, setBuildingHeight, totalFloors, setTotalFloors,
  parking, setParking, generator, setGenerator,
  lift, setLift, rajukApproved, setRajukApproved
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <MapPin className="w-4 h-4 text-indigo-500" />
        <span>Project Information</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Completion Date</label>
          <input
            type="date"
            value={completionDate}
            onChange={(e) => setCompletionDate(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Land Area</label>
          <input
            type="text"
            placeholder="e.g. 12 Katha"
            value={landArea}
            onChange={(e) => setLandArea(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Building Height</label>
          <input
            type="text"
            value={buildingHeight}
            onChange={(e) => setBuildingHeight(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Total Floors</label>
          <input
            type="number"
            value={totalFloors}
            onChange={(e) => setTotalFloors(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Parking</label>
          <input
            type="text"
            value={parking}
            onChange={(e) => setParking(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Generator</label>
          <input
            type="text"
            value={generator}
            onChange={(e) => setGenerator(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Lift</label>
          <input
            type="text"
            value={lift}
            onChange={(e) => setLift(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">RAJUK Approved?</label>
          <div className="flex items-center h-9">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rajukApproved}
                onChange={(e) => setRajukApproved(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-500 bg-slate-950 border-slate-800"
              />
              <span className="text-xs text-slate-300">Yes</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
