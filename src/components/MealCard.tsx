import { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, Flame, Sparkles, Image as ImageIcon, Pencil, Check, X } from 'lucide-react';
import type { DietEntry, FoodItem } from '@/types';

interface MealCardProps {
  meal: DietEntry;
  index: number;
  isActive: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onUpdateItems: (items: FoodItem[]) => void;
}

export default function MealCard({ meal, index, isActive, onToggle, onDelete, onUpdateItems }: MealCardProps) {
  const mealCalories = meal.items.reduce((s, i) => s + i.calories, 0);
  const mealProtein = meal.items.reduce((s, i) => s + i.protein, 0);
  const mealCarbs = meal.items.reduce((s, i) => s + i.carbs, 0);
  const mealFat = meal.items.reduce((s, i) => s + i.fat, 0);
  const mealFiber = meal.items.reduce((s, i) => s + i.fiber, 0);
  const mealAnimalProtein = meal.items.reduce((s, i) => s + i.animalProtein, 0);

  const macros = [
    { label: '蛋白质', value: mealProtein, unit: 'g', color: '#4ade80' },
    { label: '碳水', value: mealCarbs, unit: 'g', color: '#fbbf24' },
    { label: '脂肪', value: mealFat, unit: 'g', color: '#f472b6' },
    { label: '纤维', value: mealFiber, unit: 'g', color: '#a3e635' },
  ];

  return (
    <div className="relative pb-3">
      <div className="absolute left-[-13px] top-5 w-2.5 h-2.5 rounded-full bg-[#225425] ring-4 ring-[#121314] z-10" />
      <div
        className={`fb-card overflow-hidden transition-all duration-200 cursor-pointer ${
          isActive ? 'border-[#2c662d]/60' : ''
        }`}
        onClick={onToggle}
      >
        <div className="flex items-center justify-between p-3.5 hover:bg-slate-800/30 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#18191b] border border-slate-800 text-[#4ade80] flex items-center justify-center font-semibold text-xs">
              {index + 1}
            </div>
            <div>
              <h4 className="font-medium text-slate-100 text-sm tracking-wide">{meal.meal}</h4>
              <p className="text-xs text-slate-500 mt-0.5">{meal.items.length} 种食物</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-100">{mealCalories}</p>
              <p className="text-[10px] text-slate-500 tracking-wide">kcal</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1.5 rounded-md text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <Trash2 size={14} strokeWidth={2} />
            </button>
            <div className="text-slate-500">
              {isActive ? <ChevronUp size={16} strokeWidth={2} /> : <ChevronDown size={16} strokeWidth={2} />}
            </div>
          </div>
        </div>

        {isActive && (
          <div className="border-t border-slate-800 animate-fade-in p-3.5 space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-3">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[#225425]/20 border border-[#2c662d]/40 text-[#4ade80]">
                    <Sparkles size={14} strokeWidth={2} />
                  </div>
                  <div>
                    <h5 className="font-medium text-slate-100 text-xs tracking-wide">营养分析</h5>
                    <p className="text-[10px] text-slate-500">{meal.items.length} 种食物</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {macros.map((m, idx) => (
                    <div
                      key={m.label}
                      className="p-2 rounded-lg bg-[#18191b] border border-slate-800"
                      style={{ animation: `fadeSlideUp 0.25s ease-out ${idx * 0.05}s both` }}
                    >
                      <p className="text-[9px] text-slate-500 tracking-wide mb-0.5">{m.label}</p>
                      <p className="text-sm font-semibold text-slate-100">
                        {m.value}
                        <span className="text-[10px] text-slate-500 font-normal ml-0.5">{m.unit}</span>
                      </p>
                      <div className="mt-1 h-0.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, (m.value / 50) * 100)}%`,
                            backgroundColor: m.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {mealProtein > 0 && (
                  <div className="p-2.5 rounded-lg bg-[#18191b] border border-slate-800">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-slate-500 tracking-wide">优质蛋白占比</span>
                      <span className="text-[10px] font-medium text-[#4ade80]">
                        {Math.round((mealAnimalProtein / mealProtein) * 100)}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden flex">
                      <div
                        className="h-full bg-[#225425]"
                        style={{ width: `${Math.round((mealAnimalProtein / mealProtein) * 100)}%` }}
                      />
                      <div
                        className="h-full bg-slate-700"
                        style={{ width: `${100 - Math.round((mealAnimalProtein / mealProtein) * 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1 text-[9px] text-slate-600 tracking-wide">
                      <span>动物蛋白 {mealAnimalProtein}g</span>
                      <span>植物蛋白 {mealProtein - mealAnimalProtein}g</span>
                    </div>
                  </div>
                )}
              </div>

              {meal.imageUrl ? (
                <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden relative border border-slate-800">
                  <img src={meal.imageUrl} alt={meal.meal} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1d21]/60 to-transparent" />
                  <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1">
                    <ImageIcon size={10} strokeWidth={2} className="text-slate-300" />
                    <span className="text-[10px] text-slate-300">餐食照片</span>
                  </div>
                </div>
              ) : (
                <div className="w-32 h-32 flex-shrink-0 rounded-lg border border-dashed border-slate-700 bg-[#18191b]/50 flex flex-col items-center justify-center gap-1.5">
                  <ImageIcon size={18} strokeWidth={2} className="text-slate-600" />
                  <span className="text-[10px] text-slate-600">暂无照片</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] text-slate-500 flex items-center gap-1.5 tracking-widest uppercase">
                <Flame size={11} strokeWidth={2} />
                食物明细
              </p>
              <div className="space-y-0.5">
                {meal.items.map((item, idx) => (
                  <FoodItemRow key={item.id || idx} item={item} index={idx} onUpdate={(updated) => {
                    const newItems = [...meal.items];
                    newItems[idx] = updated;
                    onUpdateItems(newItems);
                  }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function FoodItemRow({ item, index, onUpdate }: { item: FoodItem; index: number; onUpdate: (item: FoodItem) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<FoodItem>({ ...item });

  const handleSave = () => {
    onUpdate(draft);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft({ ...item });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div
        className="py-2 px-2 rounded-lg bg-[#18191b] border border-[#2c662d]/30 space-y-2"
        style={{ animation: 'fadeSlideIn 0.2s ease-out both' }}
      >
        <div className="flex items-center justify-between gap-2">
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="flex-1 py-1 px-2 rounded bg-[#121314] border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-[#2c662d]/50"
            placeholder="食物名称"
          />
          <div className="flex items-center gap-1">
            <button onClick={handleSave} className="p-1 rounded-md text-[#4ade80] hover:bg-[#225425]/20 transition-colors">
              <Check size={14} strokeWidth={2} />
            </button>
            <button onClick={handleCancel} className="p-1 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors">
              <X size={14} strokeWidth={2} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          <NumberField label="热量" value={draft.calories} unit="kcal" onChange={(v) => setDraft({ ...draft, calories: v })} />
          <NumberField label="蛋白" value={draft.protein} unit="g" onChange={(v) => setDraft({ ...draft, protein: v })} />
          <NumberField label="碳水" value={draft.carbs} unit="g" onChange={(v) => setDraft({ ...draft, carbs: v })} />
          <NumberField label="脂肪" value={draft.fat} unit="g" onChange={(v) => setDraft({ ...draft, fat: v })} />
          <NumberField label="纤维" value={draft.fiber} unit="g" onChange={(v) => setDraft({ ...draft, fiber: v })} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="group flex items-center justify-between py-2 px-2 rounded-md hover:bg-slate-800/40 transition-colors"
      style={{ animation: `fadeSlideIn 0.2s ease-out ${0.1 + index * 0.03}s both` }}
    >
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-200">{item.name}</span>
        <button
          onClick={() => setIsEditing(true)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-slate-500 hover:text-[#4ade80] hover:bg-[#225425]/20 transition-all"
        >
          <Pencil size={11} strokeWidth={2} />
        </button>
      </div>
      <div className="flex items-center gap-2.5 text-[10px]">
        <span className="text-slate-400">{item.calories} kcal</span>
        <span className="text-[#4ade80]">{item.protein}g 蛋白</span>
        <span className="text-amber-400/70">{item.carbs}g 碳水</span>
        <span className="text-pink-400/70">{item.fat}g 脂肪</span>
      </div>
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-4px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

function NumberField({ label, value, unit, onChange }: { label: string; value: number; unit: string; onChange: (v: number) => void }) {
  return (
    <div>
      <label className="text-[9px] text-slate-500 mb-0.5 block">{label}</label>
      <div className="relative">
        <input
          type="number"
          min="0"
          step="0.1"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full py-1 px-1.5 rounded bg-[#121314] border border-slate-700 text-[10px] text-slate-100 focus:outline-none focus:border-[#2c662d]/50"
        />
        <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[9px] text-slate-600 pointer-events-none">{unit}</span>
      </div>
    </div>
  );
}
