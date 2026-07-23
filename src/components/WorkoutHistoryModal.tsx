import { useEffect } from 'react';
import { X, Dumbbell, Calendar, TrendingUp, Layers } from 'lucide-react';
import type { WorkoutHistoryEntry } from '@/types';

interface WorkoutHistoryModalProps {
  entry: WorkoutHistoryEntry;
  onClose: () => void;
}

export default function WorkoutHistoryModal({ entry, onClose }: WorkoutHistoryModalProps) {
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

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-[#121314]/90 backdrop-blur-sm animate-fade-in" />
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto fb-card animate-[slideUp_0.4s_ease-out_both]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#225425]" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
        >
          <X size={18} strokeWidth={2} />
        </button>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#225425]/20 border border-[#2c662d]/40">
              <Calendar size={20} className="text-[#4ade80]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-100 tracking-wide">{formatDate(entry.date)}</h3>
              <p className="text-xs text-slate-500">训练详情</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="fb-card-soft p-3 text-center">
              <div className="w-7 h-7 mx-auto mb-1 rounded-lg bg-[#225425]/15 text-[#4ade80] flex items-center justify-center">
                <TrendingUp size={14} strokeWidth={2} />
              </div>
              <p className="text-base font-semibold text-slate-100">{(entry.totalVolume / 1000).toFixed(1)}<span className="text-[10px] text-slate-500 font-normal ml-0.5">k kg</span></p>
              <p className="text-[9px] text-slate-500 tracking-widest uppercase">总容量</p>
            </div>
            <div className="fb-card-soft p-3 text-center">
              <div className="w-7 h-7 mx-auto mb-1 rounded-lg bg-[#225425]/15 text-[#4ade80] flex items-center justify-center">
                <Layers size={14} strokeWidth={2} />
              </div>
              <p className="text-base font-semibold text-slate-100">{entry.totalSets}<span className="text-[10px] text-slate-500 font-normal ml-0.5">组</span></p>
              <p className="text-[9px] text-slate-500 tracking-widest uppercase">总组数</p>
            </div>
            <div className="fb-card-soft p-3 text-center">
              <div className="w-7 h-7 mx-auto mb-1 rounded-lg bg-[#225425]/15 text-[#4ade80] flex items-center justify-center">
                <Dumbbell size={14} strokeWidth={2} />
              </div>
              <p className="text-base font-semibold text-slate-100">{entry.exercises.length}<span className="text-[10px] text-slate-500 font-normal ml-0.5">个</span></p>
              <p className="text-[9px] text-slate-500 tracking-widest uppercase">动作数</p>
            </div>
          </div>

          <div className="fb-card-soft p-3">
            <h4 className="text-[10px] text-slate-500 mb-2 tracking-widest uppercase">训练部位</h4>
            <div className="flex flex-wrap gap-1.5">
              {entry.muscleGroups.map((muscle, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-full bg-[#225425]/20 border border-[#2c662d]/30 text-[#4ade80] text-[10px]"
                >
                  {muscle}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] text-slate-500 tracking-widest uppercase flex items-center gap-2">
              <Dumbbell size={12} strokeWidth={2} />
              动作记录
            </h4>
            <div className="space-y-2">
              {entry.exercises.map((exercise, idx) => {
                const exerciseVolume = exercise.sets.reduce((sum, s) => sum + s.weight * s.reps, 0);
                return (
                  <div
                    key={exercise.id}
                    className="fb-card-soft p-3 space-y-2"
                    style={{ animation: `fadeSlideIn 0.3s ease-out ${idx * 0.05}s both` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        {exercise.image ? (
                          <img
                            src={exercise.image}
                            alt={exercise.zhName}
                            className="w-9 h-9 rounded-lg object-cover border border-slate-800"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-lg bg-[#18191b] border border-slate-800 flex items-center justify-center text-slate-600">
                            <Dumbbell size={14} strokeWidth={2} />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-slate-100">{exercise.zhName}</p>
                          <p className="text-[10px] text-slate-500">{exercise.muscle}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-slate-200">{exerciseVolume.toLocaleString()} kg</p>
                        <p className="text-[9px] text-slate-500">总容量</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {exercise.sets.map((set) => (
                        <div
                          key={set.id}
                          className="p-1.5 rounded-md bg-[#121314] border border-slate-800 text-center"
                        >
                          <p className="text-[10px] text-slate-500">第{set.setNumber}组</p>
                          <p className="text-xs text-slate-200 font-medium">{set.weight} kg × {set.reps}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#225425] text-white font-medium hover:bg-[#2c662d] active:scale-[0.98] transition-all duration-200 tracking-wide-fitbod"
          >
            关闭
          </button>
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
        `}</style>
      </div>
    </div>
  );
}
