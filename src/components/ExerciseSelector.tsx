import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { ChevronDown, Search, Dumbbell, Loader2 } from 'lucide-react';
import type { ExerciseItem } from '@/utils/exerciseDB';
import {
  loadExercises,
  filterExercises,
  getCategoryLabel,
  getZhName,
  getExerciseCategories,
  getExerciseImageUrl,
  debounce,
} from '@/utils/exerciseDB';

interface ExerciseSelectorProps {
  selectedId: string | null;
  onSelect: (exercise: ExerciseItem) => void;
  alwaysOpen?: boolean;
}

export default function ExerciseSelector({ selectedId, onSelect, alwaysOpen = false }: ExerciseSelectorProps) {
  const [open, setOpen] = useState(alwaysOpen);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [exercises, setExercises] = useState<ExerciseItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => exercises.find((e) => e.id === selectedId) || null,
    [exercises, selectedId],
  );

  const categories = useMemo(() => getExerciseCategories(exercises), [exercises]);

  const filtered = useMemo(() => {
    if (!loaded) return [];
    return filterExercises(exercises, { keyword: search, category, limit: 30 });
  }, [exercises, search, category, loaded]);

  const handleLoad = useCallback(async () => {
    if (loaded || loading) return;
    setLoading(true);
    try {
      const data = await loadExercises();
      setExercises(data);
      setLoaded(true);
    } finally {
      setLoading(false);
    }
  }, [loaded, loading]);

  const debouncedSearch = useMemo(
    () => debounce((value: string) => setSearch(value), 200),
    [],
  );

  useEffect(() => {
    if (alwaysOpen) {
      handleLoad();
    }
  }, [alwaysOpen, handleLoad]);

  const handleOpen = () => {
    if (alwaysOpen) return;
    setOpen(!open);
    if (!open) {
      handleLoad();
    }
  };

  useEffect(() => {
    if (alwaysOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [alwaysOpen]);

  const handleSelect = (exercise: ExerciseItem) => {
    onSelect(exercise);
    if (!alwaysOpen) {
      setOpen(false);
      setSearch('');
    }
  };

  const selectedZhName = selected ? getZhName(selected) : '';

  if (alwaysOpen) {
    return (
      <div className="fb-card p-3 flex flex-col h-full" ref={dropdownRef}>
        <div className="space-y-2.5 px-1 pb-2.5 border-b border-slate-800/60 mb-2">
          <p className="text-[10px] text-slate-500 tracking-widest uppercase px-1">选择训练动作</p>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="搜索动作名称、肌群、器械..."
              onChange={(e) => debouncedSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#18191b] border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-[#2c662d]/60 transition-colors"
            />
            {loading && (
              <Loader2 size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 animate-spin" />
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategory(null)}
              className={`text-xs px-2.5 py-1 rounded-md transition-all tracking-wide ${
                category === null
                  ? 'bg-[#225425] text-white'
                  : 'bg-[#18191b] text-slate-500 border border-slate-800 hover:text-slate-300 hover:border-slate-700'
              }`}
            >
              全部
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(category === cat ? null : cat)}
                className={`text-xs px-2.5 py-1 rounded-md transition-all tracking-wide ${
                  category === cat
                    ? 'bg-[#225425] text-white'
                    : 'bg-[#18191b] text-slate-500 border border-slate-800 hover:text-slate-300 hover:border-slate-700'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1 min-h-0">
          {loading ? (
            <div className="py-10 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
              <Loader2 size={15} className="animate-spin" />
              正在加载动作库...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">暂无匹配的动作</div>
          ) : (
            filtered.map((ex) => {
              const imgUrl = getExerciseImageUrl(ex);
              const zhName = getZhName(ex);
              return (
                <button
                  key={ex.id}
                  onClick={() => handleSelect(ex)}
                  className={`w-full px-2.5 py-2 rounded-lg flex items-center gap-3 transition-all duration-150 text-left ${
                    selectedId === ex.id
                      ? 'bg-[#225425]/15 border border-[#2c662d]/40'
                      : 'hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  {imgUrl ? (
                    <div className="w-10 h-10 rounded-md bg-[#18191b] border border-slate-800 overflow-hidden flex-shrink-0">
                      <img
                        src={imgUrl}
                        alt={zhName}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-md bg-[#18191b] border border-slate-800 flex items-center justify-center text-[#4ade80] flex-shrink-0">
                      <Dumbbell size={16} strokeWidth={2} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-100 text-sm truncate tracking-wide">
                      {zhName}
                    </p>
                    <p className="text-[10px] text-slate-600 mt-0.5 truncate">
                      {ex.name}
                    </p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#18191b] border border-slate-800 text-slate-500 flex-shrink-0 ml-2 tracking-wide">
                    {getCategoryLabel(ex.category)}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {loaded && filtered.length > 0 && (
          <div className="pt-2 mt-2 border-t border-slate-800/60 text-center flex-shrink-0">
            <p className="text-[10px] text-slate-600 tracking-wide">
              显示前 {filtered.length} 个结果 · 共 {exercises.length} 个动作
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleOpen}
        className="w-full fb-card px-4 py-3.5 flex items-center justify-between hover:border-slate-700 transition-all duration-200 text-left"
      >
        <div className="flex items-center gap-3">
          {selected && getExerciseImageUrl(selected) ? (
            <div className="w-10 h-10 rounded-lg bg-[#18191b] border border-slate-800 overflow-hidden flex-shrink-0">
              <img
                src={getExerciseImageUrl(selected) || ''}
                alt={selectedZhName}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="p-2 rounded-lg bg-[#18191b] border border-slate-800 text-[#4ade80]">
              <Dumbbell size={18} strokeWidth={2} />
            </div>
          )}
          <div>
            <p className="text-[10px] text-slate-500 mb-0.5 tracking-widest uppercase">选择训练动作</p>
            <p className={`font-medium text-sm ${selected ? 'text-slate-100' : 'text-slate-600'}`}>
              {selected ? selectedZhName : '点击选择动作...'}
            </p>
          </div>
        </div>
        <ChevronDown
          size={18}
          className={`text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute z-20 top-full left-0 right-0 mt-2 fb-card p-2 animate-fade-in max-h-[480px] flex flex-col">
          <div className="space-y-2 px-1 pb-2 border-b border-slate-800/60 mb-2">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="搜索动作名称、肌群、器械..."
                onChange={(e) => debouncedSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#18191b] border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-[#2c662d]/60 transition-colors"
              />
              {loading && (
                <Loader2 size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 animate-spin" />
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setCategory(null)}
                className={`text-xs px-2.5 py-1 rounded-md transition-all tracking-wide ${
                  category === null
                    ? 'bg-[#225425] text-white'
                    : 'bg-[#18191b] text-slate-500 border border-slate-800 hover:text-slate-300 hover:border-slate-700'
                }`}
              >
                全部
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(category === cat ? null : cat)}
                  className={`text-xs px-2.5 py-1 rounded-md transition-all tracking-wide ${
                    category === cat
                      ? 'bg-[#225425] text-white'
                      : 'bg-[#18191b] text-slate-500 border border-slate-800 hover:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1 pr-1">
            {loading ? (
              <div className="py-10 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
                <Loader2 size={15} className="animate-spin" />
                正在加载动作库...
              </div>
            ) : !loaded ? (
              <div className="py-10 text-center text-sm text-slate-500">点击搜索框加载动作库</div>
            ) : filtered.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">暂无匹配的动作</div>
            ) : (
              filtered.map((ex) => {
                const imgUrl = getExerciseImageUrl(ex);
                const zhName = getZhName(ex);
                return (
                  <button
                    key={ex.id}
                    onClick={() => handleSelect(ex)}
                    className={`w-full px-2.5 py-2 rounded-lg flex items-center gap-3 transition-all duration-150 text-left ${
                      selectedId === ex.id
                        ? 'bg-[#225425]/15 border border-[#2c662d]/40'
                        : 'hover:bg-slate-800/50 border border-transparent'
                    }`}
                  >
                    {imgUrl ? (
                      <div className="w-10 h-10 rounded-md bg-[#18191b] border border-slate-800 overflow-hidden flex-shrink-0">
                        <img
                          src={imgUrl}
                          alt={zhName}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-md bg-[#18191b] border border-slate-800 flex items-center justify-center text-[#4ade80] flex-shrink-0">
                        <Dumbbell size={16} strokeWidth={2} />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-100 text-sm truncate tracking-wide">
                        {zhName}
                      </p>
                      <p className="text-[10px] text-slate-600 mt-0.5 truncate">
                        {ex.name}
                      </p>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#18191b] border border-slate-800 text-slate-500 flex-shrink-0 ml-2 tracking-wide">
                      {getCategoryLabel(ex.category)}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {loaded && filtered.length > 0 && (
            <div className="pt-2 mt-2 border-t border-slate-800/60 text-center">
              <p className="text-[10px] text-slate-600 tracking-wide">
                显示前 {filtered.length} 个结果 · 共 {exercises.length} 个动作
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
