import { DollarSign } from 'lucide-react';

export default function PricingSection({ startingPrice, setStartingPrice, maxPrice, setMaxPrice }) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <DollarSign className="w-4 h-4 text-indigo-500" />
        <span>Pricing</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Starting Price (BDT) *</label>
          <input
            type="number"
            value={startingPrice}
            onChange={(e) => setStartingPrice(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-indigo-400 font-bold rounded-xl focus:outline-none text-xs font-mono"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Maximum Price (BDT)</label>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs font-mono"
          />
        </div>
      </div>
    </div>
  );
}
