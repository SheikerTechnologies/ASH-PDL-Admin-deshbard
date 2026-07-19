import { Image } from 'lucide-react';

export default function EmptyState({ title, message }) {
  return (
    <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl py-20 px-4 text-center">
      <div className="w-16 h-16 bg-slate-950/80 rounded-full flex items-center justify-center border border-slate-800/80 mx-auto mb-4 text-slate-600">
        <Image className="w-7 h-7" />
      </div>
      <h3 className="text-sm font-semibold text-slate-300">{title}</h3>
      {message && (
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1.5">{message}</p>
      )}
    </div>
  );
}
