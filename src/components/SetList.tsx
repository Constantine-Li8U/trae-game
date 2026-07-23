import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import type { WorkoutSet } from '@/types';

interface SetListProps {
  sets: WorkoutSet[];
  onToggleComplete: (setId: string) => void;
  onDelete: (setId: string) => void;
  onUpdateWeight: (setId: string, weight: number) => void;
  onUpdateReps: (setId: string, reps: number) => void;
  compact?: boolean;
}

export default function SetList({
  sets,
  onToggleComplete,
  onDelete,
  onUpdateWeight,
  onUpdateReps,
  compact = false,
}: SetListProps) {
  if (sets.length === 0) {
    if (compact) return null;
    return (
      <div className="fb-card p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[#18191b] border border-slate-800 flex items-center justify-center text-slate-700">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6.5 6.5h11l-1 14h-9l-1-14z" />
            <path d="M9 6V4h6v2" />
          </svg>
        </div>
        <p className="text-slate-500 text-sm tracking-wide">还没有组数记录</p>
        <p className="text-slate-600 text-xs mt-1">选择动作后点击「添加」开始记录</p>
      </div>
    );
  }

  const totalVolume = sets.reduce((sum, s) => sum + s.weight * s.reps, 0);

  if (compact) {
    return (
      <div className="space-y-1.5">
        {sets.map((set) => (
          <div
            key={set.id}
            className="flex items-center gap-2 py-1.5 px-2 rounded-md transition-all"
          >
            <span className="text-[10px] text-slate-500 w-8 flex-shrink-0">第{set.setNumber}组</span>

            <input
              type="number"
              value={set.weight}
              onChange={(e) => onUpdateWeight(set.id, parseFloat(e.target.value) || 0)}
              className="flex-1 min-w-0 px-2 py-1 rounded-md bg-[#18191b] border border-slate-800 focus:border-[#2c662d]/50 focus:outline-none text-slate-100 text-xs transition-colors font-medium"
            />

            <span className="text-slate-600 text-xs">×</span>

            <input
              type="number"
              value={set.reps}
              onChange={(e) => onUpdateReps(set.id, parseInt(e.target.value, 10) || 0)}
              className="flex-1 min-w-0 px-2 py-1 rounded-md bg-[#18191b] border border-slate-800 focus:border-[#2c662d]/50 focus:outline-none text-slate-100 text-xs transition-colors font-medium"
            />

            <button
              onClick={() => onDelete(set.id)}
              className="flex-shrink-0 p-1 rounded text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <Trash2 size={12} strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-medium text-slate-500 tracking-widest uppercase">
          组数记录 <span className="text-[#4ade80]">({sets.length})</span>
        </h3>
        <p className="text-xs text-slate-600">
          总容量：<span className="text-slate-400 font-medium">{totalVolume.toLocaleString()} kg</span>
        </p>
      </div>
      <div className="space-y-2">
        {sets.map((set, idx) => (
          <div
            key={set.id}
            className={`fb-card p-3 flex items-center gap-3 transition-all duration-150 ${
              set.completed ? 'opacity-60' : ''
            }`}
            style={{ animationDelay: `${idx * 30}ms` }}
          >
            <button
              onClick={() => onToggleComplete(set.id)}
              className="flex-shrink-0"
            >
              {set.completed ? (
                <CheckCircle2
                  size={20}
                  className="text-[#4ade80]"
                  fill="currentColor"
                  fillOpacity={0.15}
                />
              ) : (
                <Circle size={20} className="text-slate-700 hover:text-[#4ade80] transition-colors" />
              )}
            </button>

            <div className="w-12 h-8 flex items-center justify-center rounded-md bg-[#18191b] border border-slate-800 text-[#4ade80] font-semibold text-xs flex-shrink-0">
              {set.setNumber}
            </div>

            <div className="flex-1 flex items-center gap-3 min-w-0">
              <div className="flex-1 min-w-0">
                <input
                  type="number"
                  value={set.weight}
                  onChange={(e) => onUpdateWeight(set.id, parseFloat(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-md bg-[#18191b] border border-slate-800 focus:border-[#2c662d]/50 focus:outline-none text-slate-100 text-sm transition-colors font-medium"
                />
                <p className="text-[10px] text-slate-600 mt-0.5 pl-1 tracking-widest uppercase">重量</p>
              </div>
              <div className="flex-1 min-w-0">
                <input
                  type="number"
                  value={set.reps}
                  onChange={(e) => onUpdateReps(set.id, parseInt(e.target.value, 10) || 0)}
                  className="w-full px-2.5 py-1.5 rounded-md bg-[#18191b] border border-slate-800 focus:border-[#2c662d]/50 focus:outline-none text-slate-100 text-sm transition-colors font-medium"
                />
                <p className="text-[10px] text-slate-600 mt-0.5 pl-1 tracking-widest uppercase">次数</p>
              </div>
            </div>

            <button
              onClick={() => onDelete(set.id)}
              className="flex-shrink-0 p-1.5 rounded-md text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <Trash2 size={14} strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
