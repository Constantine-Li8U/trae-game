import type { FoodItem } from '@/types';
import { Sparkles, Flame } from 'lucide-react';

interface NutrientDashboardProps {
  mealName: string;
  items: FoodItem[];
}

export default function NutrientDashboard({ mealName, items }: NutrientDashboardProps) {
  const totalCalories = items.reduce((s, i) => s + i.calories, 0);
  const totalProtein = items.reduce((s, i) => s + i.protein, 0);
  const totalAnimalProtein = items.reduce((s, i) => s + i.animalProtein, 0);
  const totalFat = items.reduce((s, i) => s + i.fat, 0);
  const totalFiber = items.reduce((s, i) => s + i.fiber, 0);

  const macros = [
    { label: '蛋白质', value: totalProtein, unit: 'g', color: '#4ade80' },
    { label: '优质动物蛋白', value: totalAnimalProtein, unit: 'g', color: '#38bdf8' },
    { label: '脂肪', value: totalFat, unit: 'g', color: '#fbbf24' },
    { label: '膳食纤维', value: totalFiber, unit: 'g', color: '#a3e635' },
  ];

  const proteinRatio = totalProtein > 0 ? Math.round((totalAnimalProtein / totalProtein) * 100) : 0;

  return (
    <div className="fb-card p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-[#225425]/20 border border-[#2c662d]/40 text-[#4ade80]">
            <Sparkles size={16} strokeWidth={2} />
          </div>
          <div>
            <h4 className="font-medium text-slate-100 text-sm tracking-wide">{mealName} · 营养分析</h4>
            <p className="text-[10px] text-slate-500">AI 智能识别 · {items.length} 种食物</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold text-slate-100">
            {totalCalories}
          </p>
          <p className="text-[10px] text-slate-500 tracking-wide">kcal</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {macros.map((m, idx) => (
          <div
            key={m.label}
            className="p-2.5 rounded-lg bg-[#18191b] border border-slate-800"
            style={{ animation: `fadeSlideUp 0.3s ease-out ${idx * 0.08}s both` }}
          >
            <div className="flex items-end justify-between mb-1">
              <p className="text-[10px] text-slate-500 tracking-wide">{m.label}</p>
              <p className="text-[10px] text-slate-600">{m.unit}</p>
            </div>
            <p className="text-lg font-semibold text-slate-100">{m.value}</p>
            <div className="mt-1.5 h-1 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, (m.value / 40) * 100)}%`,
                  backgroundColor: m.color,
                  animation: `growBar 0.5s ease-out ${0.2 + idx * 0.08}s both`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-[#18191b] border border-slate-800 mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-slate-500 tracking-wide">优质蛋白占比</span>
          <span className="text-[10px] font-medium text-[#4ade80]">{proteinRatio}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden flex">
          <div
            className="h-full bg-[#225425]"
            style={{
              width: `${proteinRatio}%`,
              animation: `growBar 0.7s ease-out 0.5s both`,
            }}
          />
          <div
            className="h-full bg-slate-700"
            style={{
              width: `${100 - proteinRatio}%`,
              animation: `growBar 0.7s ease-out 0.5s both`,
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[9px] text-slate-600 tracking-wide">
          <span>动物蛋白 {totalAnimalProtein}g</span>
          <span>植物蛋白 {totalProtein - totalAnimalProtein}g</span>
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-[10px] text-slate-500 flex items-center gap-1.5 tracking-widest uppercase">
          <Flame size={11} strokeWidth={2} />
          食物明细
        </p>
        <div className="space-y-0.5">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2 px-2 rounded-md hover:bg-slate-800/40 transition-colors"
              style={{ animation: `fadeSlideIn 0.25s ease-out ${0.7 + idx * 0.05}s both` }}
            >
              <span className="text-xs text-slate-200">{item.name}</span>
              <div className="flex items-center gap-3 text-[10px] text-slate-500">
                <span>{item.calories} kcal</span>
                <span className="text-[#4ade80]">{item.protein}g 蛋白</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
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
