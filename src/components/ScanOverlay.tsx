import { Sparkles, ScanLine } from 'lucide-react';

interface ScanOverlayProps {
  imageUrl: string;
}

export default function ScanOverlay({ imageUrl }: ScanOverlayProps) {
  return (
    <div className="fb-card overflow-hidden relative">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={imageUrl}
          alt="餐食"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#121314]/50" />

        <div
          className="absolute left-0 right-0 h-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(34, 84, 37, 0.5), transparent)',
            animation: 'scanMove 2s ease-in-out infinite',
          }}
        />

        <div
          className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#4ade80] rounded-tl-md"
        />
        <div
          className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#4ade80] rounded-tr-md"
        />
        <div
          className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#4ade80] rounded-bl-md"
        />
        <div
          className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#4ade80] rounded-br-md"
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-[#225425]/30 blur-xl animate-pulse" />
            <div className="relative w-14 h-14 rounded-full bg-[#121314]/70 border border-[#2c662d]/50 flex items-center justify-center">
              <ScanLine size={24} className="text-[#4ade80] animate-pulse" strokeWidth={2} />
            </div>
          </div>
          <div className="text-center">
            <p className="text-white font-medium text-base tracking-wide">AI 正在扫描识别</p>
            <p className="text-slate-300 text-xs mt-1 flex items-center justify-center gap-1.5">
              <Sparkles size={12} className="text-[#4ade80] animate-pulse" strokeWidth={2} />
              智能分析食物营养成分...
            </p>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#225425] rounded-full"
              style={{ animation: 'scanProgress 2s ease-in-out infinite' }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanMove {
          0% { top: -10%; }
          50% { top: 90%; }
          100% { top: -10%; }
        }
        @keyframes scanProgress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
