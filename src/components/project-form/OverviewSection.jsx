import { Image } from 'lucide-react';

export default function OverviewSection({
  sizeMin, setSizeMin, sizeMax, setSizeMax, sizeUnit, setSizeUnit,
  bedroomsMin, setBedroomsMin, bedroomsMax, setBedroomsMax,
  bathroomsMin, setBathroomsMin, bathroomsMax, setBathroomsMax,
  totalUnits, setTotalUnits, availableUnits, setAvailableUnits
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <Image className="w-4 h-4 text-indigo-500" />
        <span>Overview</span>
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Size Min</label>
          <input
            type="number"
            value={sizeMin}
            onChange={(e) => setSizeMin(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Size Max</label>
          <input
            type="number"
            value={sizeMax}
            onChange={(e) => setSizeMax(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Unit</label>
          <input
            type="text"
            value={sizeUnit}
            onChange={(e) => setSizeUnit(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div></div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Bedrooms Min</label>
          <input
            type="number"
            value={bedroomsMin}
            onChange={(e) => setBedroomsMin(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Bedrooms Max</label>
          <input
            type="number"
            value={bedroomsMax}
            onChange={(e) => setBedroomsMax(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Bathrooms Min</label>
          <input
            type="number"
            value={bathroomsMin}
            onChange={(e) => setBathroomsMin(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Bathrooms Max</label>
          <input
            type="number"
            value={bathroomsMax}
            onChange={(e) => setBathroomsMax(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Total Units</label>
          <input
            type="number"
            value={totalUnits}
            onChange={(e) => setTotalUnits(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Available Units</label>
          <input
            type="number"
            value={availableUnits}
            onChange={(e) => setAvailableUnits(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
      </div>
    </div>
  );
}
