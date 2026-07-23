export interface WorkoutSet {
  id: string;
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  zhName: string;
  muscle: string;
  tips: string[];
  sets: WorkoutSet[];
  image?: string | null;
  gifUrl?: string | null;
  category?: string;
  target?: string;
  equipment?: string;
  exerciseId?: string;
}

export interface ExerciseTemplate {
  id: string;
  name: string;
  muscle: string;
  tips: string[];
}

export interface MuscleDistribution {
  muscle: string;
  volume: number;
  percentage: number;
  color: string;
}

export interface AIAssessment {
  totalVolume: number;
  exerciseCount: number;
  totalSets: number;
  completedSets: number;
  muscleDistribution: MuscleDistribution[];
  summary: string;
  suggestions: string[];
  score: number;
  highlights: string[];
  warnings: string[];
}

export interface WorkoutHistoryEntry {
  date: string;
  exercises: Exercise[];
  totalVolume: number;
  totalSets: number;
  muscleGroups: string[];
}

export interface FoodItem {
  id?: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  animalProtein: number;
}

export interface DietEntry {
  id: string;
  meal: '早餐' | '午餐' | '晚餐' | '加餐';
  items: FoodItem[];
  imageUrl?: string;
}

export interface DailyNutrientTarget {
  calories: number;
  protein: number;
  animalProtein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface DailyIntake {
  calories: number;
  protein: number;
  animalProtein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface TrainingFitAssessment {
  intensity: 'high' | 'medium' | 'low';
  score: number;
  summary: string;
  suggestions: string[];
  proteinGap: number;
  calorieGap: number;
}

export type TabKey = 'workout' | 'diet';

export type Gender = 'male' | 'female';
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';

export interface UserProfile {
  gender: Gender;
  height: number;
  weight: number;
  trainingYears: number;
}

export interface UserData {
  profile: UserProfile;
  level: FitnessLevel;
  levelLabel: string;
}
