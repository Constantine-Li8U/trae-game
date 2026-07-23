import { useEffect, useState } from 'react';
import { X, Sparkles, TrendingUp, AlertTriangle, CheckCircle2, Zap, Clock } from 'lucide-react';
import type { AIAssessment } from '@/types';
import MuscleChart from './MuscleChart';

interface AIAssessmentModalProps {
  assessment: AIAssessment | null;
  loading?: boolean;
  error?: string | null;
  onClose: () => void;
}

export default function AIAssessmentModal({ assessment, loading = false, error = null, onClose }: AIAssessmentModalProps) {
  const [phase, setPhase] = useState<'analyzing' | 'ready'>(loading ? 'analyzing' : 'ready');
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (!loading) {
      setPhase('ready');
      return;
    }
    setPhase('analyzing');
  }, [loading]);

  useEffect(() => {
    if (phase !== 'ready' || !assessment) return;
    let i = 0;
    const text = assessment.summary;
    const interval = setInterval(() => {
      i++;
      setDisplayedText(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 25);
    return () => clearInterval(interval);
  }, [phase, assessment?.summary]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#121314]/90 backdrop-blur-sm animate-fade-in" />
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto fb-card animate-[slideUp_0.4s_ease-out_both]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#225425]" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
        >
          <X size={18} strokeWidth={2} />
        </button>

        {loading || phase === 'analyzing' ? (
          <div className="p-12 flex flex-col items-center justify-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 rounded-full bg-[#225425]/30 blur-2xl animate-pulse" />
              <div className="relative w-16 h-16 rounded-full border-2 border-[#2c662d]/30 border-t-[#4ade80] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles size={20} className="text-[#4ade80]" strokeWidth={2} />
              </div>
            </div>
            <h3 className="text-base font-semibold text-slate-100 mb-1 tracking-wide">AI 正在分析你的训练...</h3>
            <p className="text-xs text-slate-500">正在调用后端模型计算训练容量与肌群分布</p>
          </div>
        ) : error ? (
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
              <AlertTriangle size={28} className="text-red-400" strokeWidth={2} />
            </div>
            <h3 className="text-base font-semibold text-slate-100 mb-2 tracking-wide">AI 评估失败</h3>
            <p className="text-xs text-slate-500 max-w-sm mb-6">{error}</p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#225425] text-white text-sm font-medium hover:bg-[#2c662d] active:scale-[0.98] transition-all duration-200"
            >
              关闭
            </button>
          </div>
        ) : assessment ? (
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#225425]/20 border border-[#2c662d]/40">
                <Sparkles size={20} className="text-[#4ade80]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-100 tracking-wide">AI 训练评估报告</h3>
                <p className="text-xs text-slate-500">基于今日训练数据智能生成</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <StatCard
                icon={<Zap size={14} strokeWidth={2} />}
                label="总容量"
                value={`${(assessment.totalVolume / 1000).toFixed(1)}k`}
                unit="kg"
                delay={0.1}
              />
              <StatCard
                icon={<TrendingUp size={14} strokeWidth={2} />}
                label="动作数"
                value={String(assessment.exerciseCount)}
                unit="个"
                delay={0.2}
              />
              <StatCard
                icon={<CheckCircle2 size={14} strokeWidth={2} />}
                label="完成组"
                value={`${assessment.completedSets}/${assessment.totalSets}`}
                unit="组"
                delay={0.3}
              />
              <StatCard
                icon={<Clock size={14} strokeWidth={2} />}
                label="评分"
                value={String(assessment.score)}
                unit="分"
                delay={0.4}
              />
            </div>

            <div className="fb-card-soft p-4">
              <h4 className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2 tracking-widest uppercase">
                <span className="w-0.5 h-3.5 rounded-full bg-[#225425]" />
                肌肉群分布
              </h4>
              <MuscleChart data={assessment.muscleDistribution} />
            </div>

            <div className="fb-card-soft p-4">
              <h4 className="text-xs font-semibold text-slate-400 mb-2.5 flex items-center gap-2 tracking-widest uppercase">
                <span className="w-0.5 h-3.5 rounded-full bg-[#225425]" />
                训练总结
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed min-h-[3em]">
                {displayedText}
                <span className="inline-block w-0.5 h-3.5 ml-0.5 bg-[#4ade80] align-middle animate-pulse" style={{ display: displayedText.length < assessment.summary.length ? 'inline-block' : 'none' }} />
              </p>
            </div>

            {assessment.highlights.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-400 flex items-center gap-2 tracking-widest uppercase">
                  <CheckCircle2 size={14} className="text-[#4ade80]" strokeWidth={2} />
                  亮点
                </h4>
                <div className="space-y-1.5">
                  {assessment.highlights.map((h, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#225425]/10 border border-[#2c662d]/30"
                      style={{ animation: `fadeSlideIn 0.3s ease-out ${0.5 + idx * 0.1}s both` }}
                    >
                      <CheckCircle2 size={14} className="text-[#4ade80] flex-shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-xs text-slate-300">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {assessment.warnings.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-400 flex items-center gap-2 tracking-widest uppercase">
                  <AlertTriangle size={14} className="text-amber-400" strokeWidth={2} />
                  需要注意
                </h4>
                <div className="space-y-1.5">
                  {assessment.warnings.map((w, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-400/5 border border-amber-400/20"
                      style={{ animation: `fadeSlideIn 0.3s ease-out ${0.7 + idx * 0.1}s both` }}
                    >
                      <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-xs text-slate-300">{w}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-400 flex items-center gap-2 tracking-widest uppercase">
                <Sparkles size={14} className="text-[#4ade80]" strokeWidth={2} />
                AI 建议
              </h4>
              <div className="space-y-1.5">
                {assessment.suggestions.map((s, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#18191b] border border-slate-800"
                    style={{ animation: `fadeSlideIn 0.3s ease-out ${0.9 + idx * 0.1}s both` }}
                  >
                    <div className="flex-shrink-0 w-5 h-5 rounded-md bg-[#225425] flex items-center justify-center text-[10px] font-bold text-white mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="text-xs text-slate-300">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#225425] text-white font-medium hover:bg-[#2c662d] active:scale-[0.98] transition-all duration-200 tracking-wide-fitbod"
            >
              知道了，继续加油
            </button>
          </div>
        ) : null}
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-6px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes drawRing {
          from { stroke-dasharray: 0 999; }
        }
        @keyframes growBar {
          from { width: 0 !important; }
        }
      `}</style>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  unit,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  delay: number;
}) {
  return (
    <div
      className="fb-card-soft p-2.5 text-center"
      style={{ animation: `fadeSlideIn 0.3s ease-out ${delay}s both` }}
    >
      <div className="w-7 h-7 mx-auto mb-1 rounded-lg bg-[#225425]/15 text-[#4ade80] flex items-center justify-center">
        {icon}
      </div>
      <p className="text-base font-semibold text-slate-100">
        {value}
        <span className="text-[10px] text-slate-500 font-normal ml-0.5">{unit}</span>
      </p>
      <p className="text-[9px] text-slate-500 tracking-widest uppercase">{label}</p>
    </div>
  );
}
