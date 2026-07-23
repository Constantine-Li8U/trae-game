import { create } from 'zustand';
import type { Exercise, WorkoutHistoryEntry } from '@/types';

interface WorkoutStore {
  exercises: Exercise[];
  setExercises: (exercises: Exercise[]) => void;
  addExercise: (exercise: Exercise) => void;
  removeExercise: (id: string) => void;
  updateExercise: (id: string, updater: (ex: Exercise) => Exercise) => void;

  history: WorkoutHistoryEntry[];
  addHistory: (entry: WorkoutHistoryEntry) => void;
  getHistoryByDate: (date: string) => WorkoutHistoryEntry | undefined;
}

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

const today = new Date().toISOString().split('T')[0];

const initialExercises: Exercise[] = [
  {
    id: generateId(),
    name: 'barbell bench press',
    zhName: '杠铃卧推',
    muscle: '胸部',
    tips: [
      '平躺在长凳上，双脚平放在地上，背部紧贴长凳。',
      '正手握住杠铃，握距略宽于肩宽。',
      '将杠铃慢慢降低到胸部，然后用力推起至起始位置。',
    ],
    image: '/images/0025-EIeI8Vf.jpg',
    gifUrl: '/videos/0025-EIeI8Vf.gif',
    category: 'chest',
    target: 'pectoralis major',
    equipment: 'barbell',
    exerciseId: '0025',
    sets: [
      { id: generateId(), setNumber: 1, weight: 60, reps: 10, completed: true },
      { id: generateId(), setNumber: 2, weight: 60, reps: 10, completed: true },
      { id: generateId(), setNumber: 3, weight: 65, reps: 8, completed: true },
    ],
  },
];

const demoHistory: WorkoutHistoryEntry[] = [
  {
    date: today,
    exercises: initialExercises,
    totalVolume: initialExercises.reduce((sum, e) => sum + e.sets.reduce((s, set) => s + set.weight * set.reps, 0), 0),
    totalSets: initialExercises.reduce((sum, e) => sum + e.sets.length, 0),
    muscleGroups: ['胸部'],
  },
];

export const useWorkoutStore = create<WorkoutStore>((set, get) => ({
  exercises: initialExercises,
  setExercises: (exercises) => set({ exercises }),
  addExercise: (exercise) => set((state) => ({ exercises: [...state.exercises, exercise] })),
  removeExercise: (id) =>
    set((state) => ({ exercises: state.exercises.filter((e) => e.id !== id) })),
  updateExercise: (id, updater) =>
    set((state) => ({
      exercises: state.exercises.map((e) => (e.id === id ? updater(e) : e)),
    })),

  history: demoHistory,
  addHistory: (entry) =>
    set((state) => {
      const filtered = state.history.filter((h) => h.date !== entry.date);
      return { history: [...filtered, entry] };
    }),
  getHistoryByDate: (date) => get().history.find((h) => h.date === date),
}));
