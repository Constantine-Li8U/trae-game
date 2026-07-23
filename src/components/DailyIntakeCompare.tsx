import type { DailyIntake, DailyNutrientTarget } from '@/types';
import { Target, TrendingUp } from 'lucide-react';

interface DailyIntakeCompareProps {
  intake: DailyIntake;
  target: DailyNutrientTarget;
}

const COLORS: Record<string, string> = {
  calories: '#fbbf24',
  protein: '#4ade80',
  animalProtein: '#38bdf8',
  carbs: '#facc15',
  fat: '#f87171',
  fiber: '#a3e635',
};

export default function DailyIntakeCompare({ intake, target }: DailyIntakeCompareProps) {
  const nutrients = [
    { key: 'calories', label: '热量', unit: 'kcal' },
    { key: 'protein', label: '蛋白质', unit: 'g' },
    { key: 'animalProtein', label: '优质动物蛋白', unit: 'g' },
    { key: 'carbs', label: '碳水化合物', unit: 'g' },
    { key: 'fat', label: '脂肪', unit: 'g' },
    { key: 'fiber', label: '膳食纤维', unit: 'g' },
  ] as const;

  const overall = Math.round(
    nutrients.reduce((s, n) => s + Math.min(100, (intake[n.key] / target[n.key]) * 100), 0) /
      nutrients.length,
  );

  return (
    <div className="fb-card p-4">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-1.5 rounded-lg bg-[#225425]/20 border border-[#2c662d]/40 text-[#4ade80]">
          <Target size={16} strokeWidth={2} />
        </div>
        <div>
          <h4 className="font-medium text-slate-100 text-sm tracking-wide">每日理论需求对比</h4>
          <p className="text-[10px] text-slate-500">今日摄入 vs 目标值</p>
        </div>
      </div>

      <div className="space-y-3">
        {nutrients.map((n, idx) => {
          const current = intake[n.key];
          const goal = target[n.key];
          const percent = Math.min(100, Math.round((current / goal) * 100));
          const isOver = current > goal;
          const color = COLORS[n.key] || '#4ade80';
          return (
            <div key={n.key} style={{ animation: `fadeSlideIn 0.3s ease-out ${idx * 0.06}s both` }}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-slate-500 tracking-wide">{n.label}</span>
                <div className="text-[10px]">
                  <span className={`font-medium ${isOver ? 'text-amber-400' : 'text-slate-200'}`}>
                    {current}
                  </span>
                  <span className="text-slate-600"> / {goal}{n.unit}</span>
                  <span className={`ml-2 font-medium ${percent >= 80 ? 'text-[#4ade80]' : percent >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
                    {percent}%
                  </span>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-[#1c1d21] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${percent}%`,
                    backgroundColor: color,
                    animation: `growBar 0.7s ease-out ${0.15 + idx * 0.06}s both`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <TrendingUp size={13} className="text-[#4ade80]" strokeWidth={2} />
          <span className="text-[10px] text-slate-500 tracking-wide">综合达成率</span>
        </div>
        <span className="text-base font-semibold text-slate-100">
          {overall}%
        </span>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-5px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes growBar {
          from { width: 0 !important; }
        }
      `}</style>
    </div>
  );
}
