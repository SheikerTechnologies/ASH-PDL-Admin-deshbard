import { MapPin } from 'lucide-react';

export default function LocationSection({
  country, setCountry, city, setCity, area, setArea,
  sector, setSector, road, setRoad, address, setAddress
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <MapPin className="w-4 h-4 text-indigo-500" />
        <span>Location</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Country</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Area / Neighbourhood *</label>
          <input
            type="text"
            required
            placeholder="e.g. Gulshan"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Sector</label>
          <input
            type="text"
            placeholder="e.g. Sector 2"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Road</label>
          <input
            type="text"
            placeholder="e.g. Road 11"
            value={road}
            onChange={(e) => setRoad(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
          />
        </div>
      </div>
      <div>
        <label className="block text-slate-300 text-xs font-semibold mb-1.5">Full Address</label>
        <input
          type="text"
          placeholder="e.g. House 45, Road 11, Gulshan 2, Dhaka 1212"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
        />
      </div>
    </div>
  );
}
