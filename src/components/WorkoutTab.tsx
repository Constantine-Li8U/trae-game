import { useState, useMemo, useEffect } from 'react';
import { Flame, Plus, Trash2, ChevronDown, ChevronUp, Sparkles, Dumbbell, Calendar, BookOpen } from 'lucide-react';
import ExerciseSelector from './ExerciseSelector';
import SetList from './SetList';
import ExerciseGuide from './ExerciseGuide';
import AIAssessmentModal from './AIAssessmentModal';
import WorkoutArchive from './WorkoutArchive';
import ExerciseEncyclopedia from './ExerciseEncyclopedia';
import type { WorkoutSet, AIAssessment, Exercise } from '@/types';
import { useWorkoutStore } from '@/store/workoutStore';
import type { ExerciseItem, ExerciseGuideData } from '@/utils/exerciseDB';
import {
  getCategoryLabel,
  getZhTips,
  getZhName,
  getExerciseImageUrl,
  getExerciseGifUrl,
  getTargetMuscleLabel,
  getEquipmentLabel,
  toGuideData,
} from '@/utils/exerciseDB';

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export default function WorkoutTab() {
  const exercises = useWorkoutStore((s) => s.exercises);
  const setExercises = useWorkoutStore((s) => s.setExercises);
  const history = useWorkoutStore((s) => s.history);
  const addHistory = useWorkoutStore((s) => s.addHistory);

  const [selectedExercise, setSelectedExercise] = useState<ExerciseItem | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set([exercises[0]?.id || '']));
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiAssessment, setAIAssessment] = useState<AIAssessment | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [activeGuideExerciseId, setActiveGuideExerciseId] = useState<string | null>(exercises[0]?.id || null);
  const [subView, setSubView] = useState<'today' | 'archive' | 'encyclopedia'>('today');

  function exerciseToGuideData(ex: Exercise): ExerciseGuideData {
    return {
      name: ex.name,
      zhName: ex.zhName || ex.name,
      category: ex.category || '',
      categoryLabel: ex.muscle,
      target: ex.target || '',
      targetLabel: getTargetMuscleLabel(ex.target || ''),
      equipment: ex.equipment || '',
      equipmentLabel: getEquipmentLabel(ex.equipment || ''),
      secondaryMuscles: [],
      secondaryMuscleLabels: [],
      tips: ex.tips,
      fullInstruction: ex.tips.join(' '),
      imageUrl: ex.image || null,
      gifUrl: ex.gifUrl || null,
    };
  }

  const activeGuideExercise = exercises.find((e) => e.id === activeGuideExerciseId) || null;

  const guideData: ExerciseGuideData | null = useMemo(() => {
    if (selectedExercise) {
      return toGuideData(selectedExercise);
    }
    if (activeGuideExercise) {
      return exerciseToGuideData(activeGuideExercise);
    }
    return null;
  }, [selectedExercise, activeGuideExercise]);

  const totalSets = useMemo(
    () => exercises.reduce((sum, e) => sum + e.sets.length, 0),
    [exercises],
  );
  const completedSets = useMemo(
    () => exercises.reduce((sum, e) => sum + e.sets.filter((s) => s.completed).length, 0),
    [exercises],
  );
  const totalVolume = useMemo(
    () => exercises.reduce((sum, e) => sum + e.sets.reduce((s, set) => s + set.weight * set.reps, 0), 0),
    [exercises],
  );
  const progress = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  useEffect(() => {
    if (exercises.length === 0) return;
    const today = new Date().toISOString().split('T')[0];
    const totalVolume = exercises.reduce((sum, e) => sum + e.sets.reduce((s, set) => s + set.weight * set.reps, 0), 0);
    const totalSets = exercises.reduce((sum, e) => sum + e.sets.length, 0);
    const muscleGroups = Array.from(new Set(exercises.map((e) => e.muscle).filter(Boolean)));
    addHistory({
      date: today,
      exercises,
      totalVolume,
      totalSets,
      muscleGroups,
    });
  }, [exercises, addHistory]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setActiveGuideExerciseId(id);
    setSelectedExercise(null);
  };

  const handleSelectExercise = (exercise: ExerciseItem) => {
    setSelectedExercise(exercise);
  };

  const handleAddExercise = () => {
    if (!selectedExercise) return;
    const newExercise = {
      id: generateId(),
      name: selectedExercise.name,
      zhName: getZhName(selectedExercise),
      muscle: getCategoryLabel(selectedExercise.category),
      tips: getZhTips(selectedExercise),
      image: getExerciseImageUrl(selectedExercise),
      gifUrl: getExerciseGifUrl(selectedExercise),
      category: selectedExercise.category,
      target: selectedExercise.target,
      equipment: selectedExercise.equipment,
      exerciseId: selectedExercise.id,
      sets: [],
    };
    setExercises([...exercises, newExercise]);
    setExpandedIds((prev) => new Set([...prev, newExercise.id]));
    setActiveGuideExerciseId(newExercise.id);
    setSelectedExercise(null);
  };

  const handleDeleteExercise = (id: string) => {
    const next = exercises.filter((e) => e.id !== id);
    setExercises(next);
    if (activeGuideExerciseId === id) {
      setActiveGuideExerciseId(next[0]?.id || null);
    }
  };

  const handleAddSet = (exerciseId: string, weight: number, reps: number) => {
    const newSet: WorkoutSet = {
      id: generateId(),
      setNumber: 0,
      weight,
      reps,
      completed: true,
    };
    const next = exercises.map((e) => {
      if (e.id !== exerciseId) return e;
      const nextSets = [...e.sets, newSet].map((s, i) => ({ ...s, setNumber: i + 1 }));
      return { ...e, sets: nextSets };
    });
    setExercises(next);
  };

  const handleToggleSetComplete = (exerciseId: string, setId: string) => {
    setExercises(
      exercises.map((e) => {
        if (e.id !== exerciseId) return e;
        return { ...e, sets: e.sets.map((s) => (s.id === setId ? { ...s, completed: !s.completed } : s)) };
      }),
    );
  };

  const handleDeleteSet = (exerciseId: string, setId: string) => {
    setExercises(
      exercises.map((e) => {
        if (e.id !== exerciseId) return e;
        const nextSets = e.sets
          .filter((s) => s.id !== setId)
          .map((s, i) => ({ ...s, setNumber: i + 1 }));
        return { ...e, sets: nextSets };
      }),
    );
  };

  const handleUpdateSetWeight = (exerciseId: string, setId: string, weight: number) => {
    setExercises(
      exercises.map((e) => {
        if (e.id !== exerciseId) return e;
        return { ...e, sets: e.sets.map((s) => (s.id === setId ? { ...s, weight } : s)) };
      }),
    );
  };

  const handleUpdateSetReps = (exerciseId: string, setId: string, reps: number) => {
    setExercises(
      exercises.map((e) => {
        if (e.id !== exerciseId) return e;
        return { ...e, sets: e.sets.map((s) => (s.id === setId ? { ...s, reps } : s)) };
      }),
    );
  };

  const handleGenerateAI = async () => {
    setShowAIModal(true);
    setAiLoading(true);
    setAiError(null);
    setAIAssessment(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/workout-assess`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ exercises }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || '评估失败');
      }

      const result = await response.json();
      setAIAssessment(result);
    } catch (error) {
      console.error('AI 评估失败:', error);
      setAiError(error instanceof Error ? error.message : 'AI 评估失败，请检查后端服务');
    } finally {
      setAiLoading(false);
    }
  };

  const getExerciseVolume = (ex: Exercise) => {
    return ex.sets.reduce((sum, s) => sum + s.weight * s.reps, 0);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="fb-card p-1">
        <div className="grid grid-cols-3 gap-1">
          <SubNavButton
            active={subView === 'today'}
            onClick={() => setSubView('today')}
            icon={<Dumbbell size={12} strokeWidth={2} />}
            label="今日训练"
          />
          <SubNavButton
            active={subView === 'archive'}
            onClick={() => setSubView('archive')}
            icon={<Calendar size={12} strokeWidth={2} />}
            label="训练归档"
          />
          <SubNavButton
            active={subView === 'encyclopedia'}
            onClick={() => setSubView('encyclopedia')}
            icon={<BookOpen size={12} strokeWidth={2} />}
            label="动作图鉴"
          />
        </div>
      </div>

      {subView === 'today' && (
        <div className="space-y-5 animate-fade-in">
          <div className="fb-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-slate-500 text-xs uppercase tracking-widest">今日进度</p>
                <h2 className="text-2xl font-semibold mt-1 text-slate-100 tracking-tight">{progress}%</h2>
              </div>
              <div className="p-2.5 rounded-xl bg-[#18191b] border border-slate-800 text-[#4ade80]">
                <Flame size={22} strokeWidth={2} />
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#225425] transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between text-xs text-slate-500 tracking-wide">
              <span>已完成 {completedSets} / {totalSets} 组</span>
              <span>总容量 {totalVolume.toLocaleString()} kg</span>
            </div>
          </div>

          <div className="lg:grid lg:grid-cols-5 lg:gap-5 space-y-5 lg:space-y-0">
            <div className="lg:col-span-2 flex flex-col gap-3 max-h-[560px]">
              <div className="flex-1 min-h-0">
                <ExerciseSelector
                  selectedId={selectedExercise?.id || null}
                  onSelect={handleSelectExercise}
                  alwaysOpen
                />
              </div>
              <button
                onClick={handleAddExercise}
                disabled={!selectedExercise}
                className="w-full py-3 rounded-xl bg-[#225425] text-white font-medium flex items-center justify-center gap-2 hover:bg-[#2c662d] active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed tracking-wide-fitbod flex-shrink-0"
              >
                <Plus size={18} strokeWidth={2} />
                添加到训练
              </button>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <ExerciseGuide data={guideData} compact />

              <div className="space-y-2">
                <h3 className="text-xs font-medium text-slate-500 uppercase tracking-widest px-1">本次训练</h3>
                <div className="relative pl-5 space-y-0">
                  {exercises.length > 0 && (
                    <div className="absolute left-[7px] top-0 bottom-0 w-px bg-slate-800" />
                  )}
                  {exercises.length === 0 ? (
                    <div className="fb-card p-5 text-center text-sm text-slate-500 ml-0">
                      还没有添加动作
                    </div>
                  ) : (
                    exercises.map((ex, idx) => {
                      const isExpanded = expandedIds.has(ex.id);
                      const volume = getExerciseVolume(ex);
                      return (
                        <ExerciseCard
                          key={ex.id}
                          exercise={ex}
                          index={idx}
                          isExpanded={isExpanded}
                          volume={volume}
                          onToggleExpand={() => toggleExpand(ex.id)}
                          onDelete={() => handleDeleteExercise(ex.id)}
                          onAddSet={(w, r) => handleAddSet(ex.id, w, r)}
                          onToggleSetComplete={(setId) => handleToggleSetComplete(ex.id, setId)}
                          onDeleteSet={(setId) => handleDeleteSet(ex.id, setId)}
                          onUpdateWeight={(setId, w) => handleUpdateSetWeight(ex.id, setId, w)}
                          onUpdateReps={(setId, r) => handleUpdateSetReps(ex.id, setId, r)}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-1">
            <button
              onClick={handleGenerateAI}
              disabled={exercises.length === 0}
              className="w-full py-3.5 rounded-xl bg-[#225425] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#2c662d] active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed tracking-wide-fitbod"
            >
              <Sparkles size={18} strokeWidth={2} />
              结束训练 · AI 评估
            </button>
          </div>
        </div>
      )}

      {subView === 'archive' && <WorkoutArchive history={history} />}

      {subView === 'encyclopedia' && <ExerciseEncyclopedia />}

      {showAIModal && (
        <AIAssessmentModal
          assessment={aiAssessment}
          loading={aiLoading}
          error={aiError}
          onClose={() => setShowAIModal(false)}
        />
      )}
    </div>
  );
}

interface SubNavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function SubNavButton({ active, onClick, icon, label }: SubNavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-[10px] font-medium transition-all duration-200 ${
        active
          ? 'bg-[#225425] text-white'
          : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  isExpanded: boolean;
  volume: number;
  onToggleExpand: () => void;
  onDelete: () => void;
  onAddSet: (weight: number, reps: number) => void;
  onToggleSetComplete: (setId: string) => void;
  onDeleteSet: (setId: string) => void;
  onUpdateWeight: (setId: string, weight: number) => void;
  onUpdateReps: (setId: string, reps: number) => void;
}

function ExerciseCard({
  exercise,
  index,
  isExpanded,
  volume,
  onToggleExpand,
  onDelete,
  onAddSet,
  onToggleSetComplete,
  onDeleteSet,
  onUpdateWeight,
  onUpdateReps,
}: ExerciseCardProps) {
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');

  const handleAdd = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps, 10);
    if (!isNaN(w) && !isNaN(r) && w >= 0 && r > 0) {
      onAddSet(w, r);
      setReps('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="relative pb-3">
      <div className="absolute left-[-13px] top-5 w-2.5 h-2.5 rounded-full bg-[#225425] ring-4 ring-[#121314] z-10" />
      <div className="fb-card overflow-hidden transition-all duration-200">
        <div
          className="flex items-center justify-between p-3.5 hover:bg-slate-800/30 transition-colors cursor-pointer"
          onClick={onToggleExpand}
        >
          <div className="flex items-center gap-3">
            {exercise.image ? (
              <div className="w-9 h-9 rounded-lg bg-[#18191b] border border-slate-800 overflow-hidden flex-shrink-0">
                <img
                  src={exercise.image}
                  alt={exercise.zhName || exercise.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-9 h-9 rounded-lg bg-[#18191b] border border-slate-800 text-[#4ade80] flex items-center justify-center font-semibold text-xs">
                {index + 1}
              </div>
            )}
            <div>
              <h4 className="font-medium text-slate-100 text-sm tracking-wide">
                {exercise.zhName || exercise.name}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {exercise.sets.length} 组 · {volume.toLocaleString()} kg
              </p>
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1.5 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <Trash2 size={14} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleExpand();
              }}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-700/50 transition-all"
            >
              {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="px-3.5 pb-3.5 space-y-3 border-t border-slate-800/60 pt-3">
            <div className="space-y-2">
              <p className="text-[10px] font-medium text-slate-600 tracking-widest uppercase">添加一组</p>
              <div className="flex gap-2">
                <div className="flex-1">
                  <input
                    type="number"
                    min="0"
                    step="2.5"
                    placeholder="重量 kg"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full px-2.5 py-2 rounded-lg bg-[#18191b] border border-slate-800 text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2c662d]/50 transition-colors text-xs font-medium"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="number"
                    min="1"
                    placeholder="次数"
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full px-2.5 py-2 rounded-lg bg-[#18191b] border border-slate-800 text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2c662d]/50 transition-colors text-xs font-medium"
                  />
                </div>
                <button
                  onClick={handleAdd}
                  className="px-3 py-2 rounded-lg bg-[#225425] text-white text-xs font-medium flex items-center justify-center hover:bg-[#2c662d] active:scale-[0.97] transition-all duration-150"
                >
                  <Plus size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {exercise.sets.length > 0 && (
              <SetList
                sets={exercise.sets}
                onToggleComplete={onToggleSetComplete}
                onDelete={onDeleteSet}
                onUpdateWeight={onUpdateWeight}
                onUpdateReps={onUpdateReps}
                compact
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
