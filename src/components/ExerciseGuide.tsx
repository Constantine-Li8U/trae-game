import { Lightbulb, Info, Play, Pause } from 'lucide-react';
import { useState, useEffect } from 'react';

export interface ExerciseGuideData {
  name: string;
  zhName: string;
  category: string;
  categoryLabel: string;
  target: string;
  targetLabel: string;
  equipment: string;
  equipmentLabel: string;
  secondaryMuscles: string[];
  secondaryMuscleLabels: string[];
  tips: string[];
  fullInstruction: string;
  imageUrl: string | null;
  gifUrl: string | null;
}

interface ExerciseGuideProps {
  data: ExerciseGuideData | null;
  compact?: boolean;
}

export default function ExerciseGuide({ data, compact = false }: ExerciseGuideProps) {
  const [showFull, setShowFull] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgLoaded(false);
    setShowFull(false);
  }, [data?.name]);

  if (!data) {
    return (
      <div className="fb-card overflow-hidden">
        <div className={`${compact ? 'h-20' : 'aspect-[4/3]'} relative bg-[#18191b] flex items-center justify-center`}>
          <p className="text-slate-600 text-sm tracking-wide">选择动作查看指引</p>
        </div>
      </div>
    );
  }

  const mediaUrl = isPlaying ? data.gifUrl : data.imageUrl;

  if (compact) {
    return (
      <div className="fb-card overflow-hidden">
        <div className="flex">
          <div className="relative w-40 flex-shrink-0 bg-[#18191b] overflow-hidden border-r border-slate-800">
            {mediaUrl && (
              <>
                {!imgLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-[#225425]/30 border-t-[#4ade80] rounded-full animate-spin" />
                  </div>
                )}
                <img
                  src={mediaUrl}
                  alt={data.zhName}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgLoaded(true)}
                />
              </>
            )}
            {data.gifUrl && (
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  setImgLoaded(false);
                }}
                className="absolute bottom-2 right-2 w-7 h-7 rounded-md bg-[#121314]/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-[#4ade80] hover:border-[#2c662d]/40 transition-all"
              >
                {isPlaying ? <Pause size={13} strokeWidth={2} /> : <Play size={13} strokeWidth={2} />}
              </button>
            )}
          </div>

          <div className="flex-1 p-3.5 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <h4 className="font-semibold text-slate-100 text-base tracking-wide truncate">{data.zhName}</h4>
                <p className="text-[10px] text-slate-600 mt-0.5 tracking-wide truncate">{data.name}</p>
              </div>
              <div className="flex-shrink-0 flex gap-1">
                <div className="px-2 py-0.5 rounded-md bg-[#18191b] border border-slate-800">
                  <span className="text-[9px] text-slate-400 tracking-widest uppercase">
                    {data.equipmentLabel}
                  </span>
                </div>
                <div className="px-2 py-0.5 rounded-md bg-[#225425]/20 border border-[#2c662d]/40">
                  <span className="text-[9px] text-[#4ade80] font-medium tracking-wide">
                    {data.categoryLabel}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 mb-2">
              目标：{data.targetLabel}
            </p>

            <div className="space-y-1.5">
              {data.tips.map((tip, idx) => (
                <div key={idx} className="flex gap-1.5">
                  <div className="flex-shrink-0 w-4 h-4 rounded bg-[#225425]/20 border border-[#2c662d]/40 flex items-center justify-center text-[9px] font-semibold text-[#4ade80] mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fb-card overflow-hidden">
      <div className="relative aspect-[4/3] bg-[#18191b] overflow-hidden">
        {mediaUrl && (
          <>
            {!imgLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#225425]/30 border-t-[#4ade80] rounded-full animate-spin" />
              </div>
            )}
            <img
              src={mediaUrl}
              alt={data.zhName}
              className={`w-full h-full object-contain transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgLoaded(true)}
            />
          </>
        )}

        <div className="absolute top-3 left-3 flex gap-1.5">
          <div className="px-2.5 py-1 rounded-md bg-[#121314]/80 border border-slate-800 backdrop-blur-sm">
            <span className="text-[10px] text-slate-400 tracking-widest uppercase">
              {data.equipmentLabel}
            </span>
          </div>
        </div>

        <div className="absolute top-3 right-3">
          <div className="px-2.5 py-1 rounded-md bg-[#225425]/20 border border-[#2c662d]/40 backdrop-blur-sm">
            <span className="text-[10px] text-[#4ade80] font-medium tracking-wide">
              {data.categoryLabel}
            </span>
          </div>
        </div>

        {data.gifUrl && (
          <button
            onClick={() => {
              setIsPlaying(!isPlaying);
              setImgLoaded(false);
            }}
            className="absolute bottom-3 right-3 w-8 h-8 rounded-md bg-[#121314]/80 border border-slate-800 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-[#4ade80] hover:border-[#2c662d]/40 transition-all"
          >
            {isPlaying ? <Pause size={14} strokeWidth={2} /> : <Play size={14} strokeWidth={2} />}
          </button>
        )}
      </div>

      <div className="p-4 space-y-4">
        <div>
          <h4 className="font-medium text-slate-100 text-sm tracking-wide">{data.zhName}</h4>
          <p className="text-[10px] text-slate-600 mt-0.5 tracking-wide">{data.name}</p>
          <p className="text-xs text-slate-500 mt-1.5">
            目标：{data.targetLabel}
            {data.secondaryMuscleLabels.length > 0 && ` · 协同：${data.secondaryMuscleLabels.slice(0, 3).join('、')}`}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60">
          <div className="p-1.5 rounded-md bg-[#18191b] border border-slate-800 text-[#4ade80]">
            <Lightbulb size={13} strokeWidth={2} />
          </div>
          <span className="text-xs text-slate-500 tracking-wide uppercase">动作要点</span>
        </div>
        <div className="space-y-2.5">
          {data.tips.map((tip, idx) => (
            <div key={idx} className="flex gap-2.5">
              <div className="flex-shrink-0 w-5 h-5 rounded-md bg-[#225425]/20 border border-[#2c662d]/40 flex items-center justify-center text-[10px] font-semibold text-[#4ade80]">
                {idx + 1}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-0.5">{tip}</p>
            </div>
          ))}
        </div>

        {data.fullInstruction && data.fullInstruction.length > 50 && (
          <div className="pt-3 border-t border-slate-800/60">
            <button
              onClick={() => setShowFull(!showFull)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#4ade80] transition-colors tracking-wide"
            >
              <Info size={12} strokeWidth={2} />
              {showFull ? '收起详细说明' : '查看完整动作说明'}
            </button>
            {showFull && (
              <p className="mt-3 text-xs text-slate-400 leading-relaxed animate-fade-in">
                {data.fullInstruction}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
