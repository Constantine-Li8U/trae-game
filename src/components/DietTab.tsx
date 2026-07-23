import { useState, useMemo } from 'react';
import MealUploader from './MealUploader';
import type { MealType } from './MealUploader';
import ScanOverlay from './ScanOverlay';
import MealCard from './MealCard';
import DailyIntakeCompare from './DailyIntakeCompare';
import TrainingFitAssessment from './TrainingFitAssessment';
import type { DietEntry, FoodItem, DailyIntake, TrainingFitAssessment as TFA } from '@/types';
import { calculateDailyIntake, assessTrainingFit, dailyTarget } from '@/utils/dietAI';
import { useWorkoutStore } from '@/store/workoutStore';
import { UtensilsCrossed } from 'lucide-react';

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

function createFoodItem(item: Partial<FoodItem>): FoodItem {
  return {
    id: generateId(),
    name: item.name || '未知食物',
    calories: item.calories || 0,
    protein: item.protein || 0,
    carbs: item.carbs || 0,
    fat: item.fat || 0,
    fiber: item.fiber || 0,
    animalProtein: item.animalProtein || 0,
  };
}

const initialMeals: DietEntry[] = [
  {
    id: generateId(),
    meal: '早餐',
    items: [
      createFoodItem({ name: '燕麦粥', calories: 280, protein: 10, carbs: 50, fat: 5, fiber: 8, animalProtein: 0 }),
      createFoodItem({ name: '水煮蛋 2个', calories: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, animalProtein: 12 }),
      createFoodItem({ name: '香蕉', calories: 105, protein: 1, carbs: 27, fat: 0, fiber: 3, animalProtein: 0 }),
    ],
  },
  {
    id: generateId(),
    meal: '午餐',
    items: [
      createFoodItem({ name: '糙米饭', calories: 220, protein: 5, carbs: 45, fat: 2, fiber: 4, animalProtein: 0 }),
      createFoodItem({ name: '鸡胸肉', calories: 165, protein: 31, carbs: 0, fat: 4, fiber: 0, animalProtein: 31 }),
      createFoodItem({ name: '西兰花', calories: 55, protein: 4, carbs: 11, fat: 0, fiber: 5, animalProtein: 0 }),
    ],
  },
];

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export default function DietTab() {
  const exercises = useWorkoutStore((s) => s.exercises);
  const [meals, setMeals] = useState<DietEntry[]>(initialMeals);
  const [isScanning, setIsScanning] = useState(false);
  const [scanImageUrl, setScanImageUrl] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [expandedMealId, setExpandedMealId] = useState<string | null>(meals[0]?.id || null);

  const dailyIntake: DailyIntake = useMemo(() => calculateDailyIntake(meals), [meals]);

  const totalVolume = useMemo(
    () => exercises.reduce((sum, e) => sum + e.sets.reduce((s, set) => s + set.weight * set.reps, 0), 0),
    [exercises],
  );
  const totalSets = useMemo(() => exercises.reduce((sum, e) => sum + e.sets.length, 0), [exercises]);
  const completedSets = useMemo(
    () => exercises.reduce((sum, e) => sum + e.sets.filter((s) => s.completed).length, 0),
    [exercises],
  );

  const fitAssessment: TFA = useMemo(
    () => assessTrainingFit(dailyIntake, totalVolume, completedSets, totalSets),
    [dailyIntake, totalVolume, completedSets, totalSets],
  );

  const handleImageSelected = async (imageUrl: string, mealType: MealType) => {
    setScanImageUrl(imageUrl);
    setIsScanning(true);
    setScanError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/identify-meal`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageUrl }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || '识别失败');
      }

      const result = await response.json();

      const rawFoods: Partial<FoodItem>[] = result.foods || [];
      const newMeal: DietEntry = {
        id: generateId(),
        meal: mealType,
        items: rawFoods
          .filter((food): food is Partial<FoodItem> & { name: string } => Boolean(food.name))
          .map((food) => createFoodItem(food)),
        imageUrl,
      };

      if (!newMeal.items.length && result.mealName) {
        newMeal.items = [
          createFoodItem({
            name: result.mealName,
            calories: result.calories || 0,
            protein: result.protein || 0,
            animalProtein: result.animalProtein || 0,
            fat: result.fat || 0,
            carbs: result.carbs || 0,
            fiber: result.fiber || 0,
          }),
        ];
      }

      setMeals((prev) => [...prev, newMeal]);
      setExpandedMealId(newMeal.id);
    } catch (error) {
      console.error('AI 识别失败:', error);
      setScanError(error instanceof Error ? error.message : '识别失败，请重试');
    } finally {
      setIsScanning(false);
      setScanImageUrl(null);
    }
  };

  const handleDeleteMeal = (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
    if (expandedMealId === id) {
      const remaining = meals.filter((m) => m.id !== id);
      setExpandedMealId(remaining[0]?.id || null);
    }
  };

  const handleToggleMeal = (id: string) => {
    setExpandedMealId(expandedMealId === id ? null : id);
  };

  const totalCalories = dailyIntake.calories;
  const targetCalories = dailyTarget.calories;
  const calorieProgress = Math.min(100, Math.round((totalCalories / targetCalories) * 100));

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="fb-card p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-500 text-xs uppercase tracking-widest">今日摄入</p>
            <h2 className="text-2xl font-semibold mt-1 text-slate-100 tracking-tight">
              {totalCalories}
              <span className="text-base text-slate-500 font-normal"> / {targetCalories} kcal</span>
            </h2>
          </div>
          <div className="p-2.5 rounded-xl bg-[#18191b] border border-slate-800 text-[#4ade80]">
            <UtensilsCrossed size={22} strokeWidth={2} />
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#225425] transition-all duration-700 ease-out"
            style={{ width: `${calorieProgress}%` }}
          />
        </div>
        <div className="mt-3 flex justify-between text-xs text-slate-500 tracking-wide">
          <span>已摄入 {meals.length} 餐</span>
          <span>达成率 {calorieProgress}%</span>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-5 lg:gap-5 space-y-5 lg:space-y-0">
        <div className="lg:col-span-3 space-y-4">
          {isScanning && scanImageUrl ? (
            <ScanOverlay imageUrl={scanImageUrl} />
          ) : (
            <MealUploader onImageSelected={handleImageSelected} isScanning={isScanning} />
          )}

          {scanError && (
            <div className="fb-card p-4 border-red-500/30 bg-red-500/5">
              <p className="text-sm text-red-400">识别失败：{scanError}</p>
              <p className="text-xs text-slate-500 mt-1">请重试或检查网络连接</p>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="text-xs font-medium text-slate-500 px-1 tracking-widest uppercase flex items-center justify-between">
              <span>今日餐食</span>
              <span className="text-[#4ade80]">{meals.length} 餐</span>
            </h3>
            <div className="relative pl-5 space-y-0">
              {meals.length > 0 && (
                <div className="absolute left-[7px] top-0 bottom-0 w-px bg-slate-800" />
              )}
              {meals.length === 0 ? (
                <div className="fb-card p-5 text-center text-sm text-slate-500 ml-0">
                  还没有记录餐食
                </div>
              ) : (
                meals.map((meal, idx) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    index={idx}
                    isActive={expandedMealId === meal.id}
                    onToggle={() => handleToggleMeal(meal.id)}
                    onDelete={() => handleDeleteMeal(meal.id)}
                    onUpdateItems={(items) => {
                      setMeals((prev) =>
                        prev.map((m) => (m.id === meal.id ? { ...m, items } : m)),
                      );
                    }}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <DailyIntakeCompare intake={dailyIntake} target={dailyTarget} />
          <TrainingFitAssessment assessment={fitAssessment} />
        </div>
      </div>
    </div>
  );
}
