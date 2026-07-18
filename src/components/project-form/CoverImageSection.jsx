import { Image } from 'lucide-react';
import FileUploader from './FileUploader';

export default function CoverImageSection({ coverImage, setCoverImage }) {
  return (
    <div className="bg-slate-950/40 border border-slate-850 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2 border-b border-slate-800 pb-2">
        <Image className="w-4 h-4 text-indigo-500" />
        <span>Cover Image</span>
      </h3>
      <FileUploader
        label="Cover Image"
        value={coverImage}
        onChange={setCoverImage}
        id="coverImage-file-input"
      />
    </div>
  );
}
