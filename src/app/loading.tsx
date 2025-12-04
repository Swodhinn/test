import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#fafafa]">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-black/5 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-black rounded-full animate-spin"></div>
      </div>
      <p className="mt-4 text-black/40 text-sm font-medium tracking-widest uppercase animate-pulse">
        Loading Lumière
      </p>
    </div>
  );
}

