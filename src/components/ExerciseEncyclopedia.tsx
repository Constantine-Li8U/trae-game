import { useEffect, useState, useMemo } from 'react';
import { Search, Dumbbell, Info, AlertCircle, ChevronRight, ChevronDown } from 'lucide-react';
import type { ExerciseItem } from '@/utils/exerciseDB';
import {
  loadExercises,
  getCategoryLabel,
  getEquipmentLabel,
  getTargetMuscleLabel,
  getZhName,
  getZhTips,
} from '@/utils/exerciseDB';

export default function ExerciseEncyclopedia() {
  const [exercises, setExercises] = useState<ExerciseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    loadExercises().then((data) => {
      setExercises(data);
      setLoading(false);
    });
  }, []);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    exercises.forEach((e) => {
      if (!map.has(e.category)) {
        map.set(e.category, getCategoryLabel(e.category));
      }
    });
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1], 'zh'));
  }, [exercises]);

  const filteredExercises = useMemo(() => {
    let result = exercises;
    if (selectedCategory) {
      result = result.filter((e) => e.category === selectedCategory);
    }
    const kw = search.trim().toLowerCase();
    if (kw) {
      result = result.filter((e) => {
        const zhName = getZhName(e).toLowerCase();
        return (
          e.name.toLowerCase().includes(kw) ||
          zhName.includes(kw) ||
          getCategoryLabel(e.category).includes(kw) ||
          getTargetMuscleLabel(e.target).includes(kw) ||
          getEquipmentLabel(e.equipment).includes(kw)
        );
      });
    }
    return result;
  }, [exercises, selectedCategory, search]);

  const groupedExercises = useMemo(() => {
    const map = new Map<string, ExerciseItem[]>();
    filteredExercises.forEach((e) => {
      const cat = getCategoryLabel(e.category);
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat)!.push(e);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], 'zh'));
  }, [filteredExercises]);

  if (loading) {
    return (
      <div className="fb-card p-12 flex flex-col items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#2c662d]/30 border-t-[#4ade80] animate-spin mb-3" />
        <p className="text-xs text-slate-500">正在加载动作库...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="fb-card p-3 space-y-3">
        <div className="relative">
          <Search size={15} strokeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="搜索动作名称、部位、器械..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#18191b] border border-slate-800 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-[#2c662d]/50 transition-colors text-xs"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-2.5 py-1 rounded-full text-[10px] transition-all ${
              selectedCategory === null
                ? 'bg-[#225425] text-white'
                : 'bg-[#18191b] text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            全部
          </button>
          {categories.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-2.5 py-1 rounded-full text-[10px] transition-all ${
                selectedCategory === key
                  ? 'bg-[#225425] text-white'
                  : 'bg-[#18191b] text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {groupedExercises.length === 0 ? (
          <div className="fb-card p-8 text-center">
            <p className="text-sm text-slate-500">未找到匹配的动作</p>
          </div>
        ) : (
          groupedExercises.map(([category, items]) => (
            <div key={category} className="space-y-2">
              <h3 className="text-xs font-medium text-slate-400 flex items-center gap-2 px-1 tracking-widest uppercase">
                <Dumbbell size={12} strokeWidth={2} className="text-[#4ade80]" />
                {category}
                <span className="text-[10px] text-slate-600 normal-case">({items.length})</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {items.map((exercise) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    isExpanded={expandedId === exercise.id}
                    onToggle={() => setExpandedId(expandedId === exercise.id ? null : exercise.id)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function ExerciseCard({
  exercise,
  isExpanded,
  onToggle,
}: {
  exercise: ExerciseItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const zhName = getZhName(exercise);
  const tips = getZhTips(exercise);
  const gifUrl = exercise.gif_url || exercise.image;

  return (
    <div className="fb-card overflow-hidden transition-all duration-200">
      <div
        className="flex items-center gap-3 p-3 cursor-pointer hover:bg-slate-800/30 transition-colors"
        onClick={onToggle}
      >
        <div className="w-14 h-14 rounded-lg bg-[#18191b] border border-slate-800 overflow-hidden flex-shrink-0">
          {exercise.image ? (
            <img
              src={exercise.image}
              alt={zhName}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-600">
              <Dumbbell size={18} strokeWidth={2} />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-slate-100 truncate">{zhName}</h4>
          <p className="text-[10px] text-slate-500 mt-0.5 truncate">{getTargetMuscleLabel(exercise.target)} · {getEquipmentLabel(exercise.equipment)}</p>
        </div>
        <div className="text-slate-500">
          {isExpanded ? <ChevronDown size={16} strokeWidth={2} /> : <ChevronRight size={16} strokeWidth={2} />}
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-slate-800 p-3 space-y-3 animate-fade-in">
          {gifUrl && (
            <div className="rounded-lg overflow-hidden border border-slate-800 bg-[#18191b]">
              <img
                src={gifUrl}
                alt={`${zhName} 动作示范`}
                className="w-full h-44 object-contain"
                loading="lazy"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            <Tag label={getCategoryLabel(exercise.category)} />
            <Tag label={getTargetMuscleLabel(exercise.target)} />
            <Tag label={getEquipmentLabel(exercise.equipment)} />
            {exercise.secondary_muscles.slice(0, 2).map((m, idx) => (
              <Tag key={idx} label={getTargetMuscleLabel(m)} />
            ))}
          </div>

          <div className="space-y-1.5">
            <h5 className="text-[10px] text-slate-500 flex items-center gap-1.5 tracking-widest uppercase">
              <Info size={11} strokeWidth={2} />
              动作步骤
            </h5>
            <ol className="space-y-1.5">
              {tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#225425]/20 text-[#4ade80] text-[10px] flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ol>
          </div>

          {exercise.instructions.zh && (
            <div className="p-2.5 rounded-lg bg-[#18191b] border border-slate-800">
              <p className="text-[11px] text-slate-400 leading-relaxed">{exercise.instructions.zh}</p>
            </div>
          )}

          <div className="flex items-start gap-2 text-[11px] text-amber-400/80">
            <AlertCircle size={13} strokeWidth={2} className="flex-shrink-0 mt-0.5" />
            <span>动作过程中保持核心收紧，注意控制节奏，避免借力或过度伸展。</span>
          </div>
        </div>
      )}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="px-2 py-0.5 rounded-full bg-[#18191b] border border-slate-800 text-[10px] text-slate-400">
      {label}
    </span>
  );
}
