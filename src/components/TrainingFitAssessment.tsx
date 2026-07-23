import type { TrainingFitAssessment as TFA } from '@/types';
import { Lightbulb, Dumbbell } from 'lucide-react';

interface TrainingFitAssessmentProps {
  assessment: TFA;
}

export default function TrainingFitAssessment({ assessment }: TrainingFitAssessmentProps) {
  const intensityConfig = {
    high: { label: '高强度', color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30' },
    medium: { label: '中等强度', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
    low: { label: '低强度', color: 'text-[#4ade80]', bg: 'bg-[#225425]/20', border: 'border-[#2c662d]/40' },
  };

  const config = intensityConfig[assessment.intensity];

  const scoreColor =
    assessment.score >= 80
      ? '#4ade80'
      : assessment.score >= 60
      ? '#fbbf24'
      : '#f87171';

  return (
    <div className="fb-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-[#225425]/20 border border-[#2c662d]/40 text-[#4ade80]">
            <Dumbbell size={16} strokeWidth={2} />
          </div>
          <div>
            <h4 className="font-medium text-slate-100 text-sm tracking-wide">训练适配度评估</h4>
            <p className="text-[10px] text-slate-500">结合今日训练智能分析</p>
          </div>
        </div>
        <span className={`text-[10px] px-2.5 py-1 rounded-full ${config.bg} ${config.border} border ${config.color} font-medium tracking-wide`}>
          {config.label}
        </span>
      </div>

      <div className="flex items-center gap-3 mb-4 p-3 rounded-lg bg-[#18191b] border border-slate-800">
        <div className="relative w-14 h-14 flex-shrink-0">
          <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#1c1d21"
              strokeWidth="6"
            />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke={scoreColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${(assessment.score / 100) * 163} 163`}
              style={{ animation: 'drawScore 1s ease-out 0.2s both' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-semibold" style={{ color: scoreColor }}>
              {assessment.score}
            </span>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
            {assessment.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="p-2.5 rounded-lg bg-[#18191b] border border-slate-800">
          <p className="text-[10px] text-slate-500 mb-1 tracking-wide">蛋白缺口</p>
          <p className={`text-base font-semibold ${assessment.proteinGap > 0 ? 'text-amber-400' : 'text-[#4ade80]'}`}>
            {assessment.proteinGap > 0 ? `-${assessment.proteinGap}` : `+${Math.abs(assessment.proteinGap)}`}
            <span className="text-[10px] text-slate-500 font-normal ml-0.5">g</span>
          </p>
        </div>
        <div className="p-2.5 rounded-lg bg-[#18191b] border border-slate-800">
          <p className="text-[10px] text-slate-500 mb-1 tracking-wide">热量缺口</p>
          <p className={`text-base font-semibold ${assessment.calorieGap > 0 ? 'text-amber-400' : 'text-rose-400'}`}>
            {assessment.calorieGap > 0 ? `-${assessment.calorieGap}` : `+${Math.abs(assessment.calorieGap)}`}
            <span className="text-[10px] text-slate-500 font-normal ml-0.5">kcal</span>
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] text-slate-500 flex items-center gap-1.5 tracking-widest uppercase">
          <Lightbulb size={11} strokeWidth={2} className="text-amber-400" />
          AI 建议
        </p>
        <div className="space-y-1.5">
          {assessment.suggestions.map((s, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#18191b] border border-slate-800"
              style={{ animation: `fadeSlideIn 0.3s ease-out ${0.4 + idx * 0.08}s both` }}
            >
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#225425] flex items-center justify-center text-[10px] font-semibold text-[#4ade80] mt-0.5">
                {idx + 1}
              </div>
              <span className="text-xs text-slate-300 leading-relaxed">{s}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes drawScore {
          from { stroke-dasharray: 0 163; }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-5px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
