import { DollarSign } from 'lucide-react';

export default function PaymentSection({
  bookingMoney, setBookingMoney,
  installmentAvailable, setInstallmentAvailable,
  installmentDuration, setInstallmentDuration
}) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <DollarSign className="w-4 h-4 text-indigo-500" />
        <span>Payment</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Booking Money (BDT)</label>
          <input
            type="number"
            value={bookingMoney}
            onChange={(e) => setBookingMoney(Number(e.target.value))}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs font-mono"
          />
        </div>
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Installment Available?</label>
          <div className="flex items-center h-9">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={installmentAvailable}
                onChange={(e) => setInstallmentAvailable(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-500 bg-slate-950 border-slate-800"
              />
              <span className="text-xs text-slate-300 font-semibold">Enable payment schedules</span>
            </label>
          </div>
        </div>
      </div>
      {installmentAvailable && (
        <div>
          <label className="block text-slate-300 text-xs font-semibold mb-1.5">Installment Duration</label>
          <input
            type="text"
            placeholder="e.g. 36 Months"
            value={installmentDuration}
            onChange={(e) => setInstallmentDuration(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-950 border border-slate-850 text-white rounded-xl focus:outline-none text-xs"
          />
        </div>
      )}
    </div>
  );
}
