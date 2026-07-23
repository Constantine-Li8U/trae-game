import type { FoodItem, DietEntry, DailyNutrientTarget, DailyIntake, TrainingFitAssessment } from '@/types';

export const dailyTarget: DailyNutrientTarget = {
  calories: 2400,
  protein: 150,
  animalProtein: 100,
  carbs: 300,
  fat: 80,
  fiber: 30,
};

const mockFoodDatabase: Record<string, FoodItem> = {
  '鸡胸肉': { name: '鸡胸肉', calories: 165, protein: 31, carbs: 0, fat: 4, fiber: 0, animalProtein: 31 },
  '三文鱼': { name: '三文鱼', calories: 200, protein: 22, carbs: 0, fat: 12, fiber: 0, animalProtein: 22 },
  '鸡蛋': { name: '水煮蛋 2个', calories: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, animalProtein: 12 },
  '燕麦': { name: '燕麦粥', calories: 280, protein: 10, carbs: 50, fat: 5, fiber: 8, animalProtein: 0 },
  '米饭': { name: '糙米饭', calories: 220, protein: 5, carbs: 45, fat: 2, fiber: 4, animalProtein: 0 },
  '西兰花': { name: '西兰花', calories: 55, protein: 4, carbs: 11, fat: 0, fiber: 5, animalProtein: 0 },
  '香蕉': { name: '香蕉', calories: 105, protein: 1, carbs: 27, fat: 0, fiber: 3, animalProtein: 0 },
  '蛋白粉': { name: '蛋白粉', calories: 120, protein: 24, carbs: 3, fat: 1, fiber: 1, animalProtein: 24 },
  '杏仁': { name: '杏仁', calories: 160, protein: 6, carbs: 6, fat: 14, fiber: 4, animalProtein: 0 },
  '藜麦': { name: '藜麦', calories: 222, protein: 8, carbs: 39, fat: 4, fiber: 5, animalProtein: 0 },
  '菠菜': { name: '菠菜沙拉', calories: 50, protein: 3, carbs: 7, fat: 1, fiber: 2, animalProtein: 0 },
};

export function generateMockFoodRecognition(_imageUrl: string): {
  mealType: DietEntry['meal'];
  items: FoodItem[];
  dishName: string;
} {
  const mealTypes: DietEntry['meal'][] = ['早餐', '午餐', '晚餐', '加餐'];
  const randomMeal = mealTypes[Math.floor(Math.random() * mealTypes.length)];

  const presets: Record<DietEntry['meal'], { dishName: string; items: string[] }[]> = {
    '早餐': [
      { dishName: '营养早餐套餐', items: ['燕麦', '鸡蛋', '香蕉'] },
      { dishName: '蛋白早餐', items: ['鸡蛋', '燕麦', '杏仁'] },
    ],
    '午餐': [
      { dishName: '健身午餐', items: ['鸡胸肉', '米饭', '西兰花'] },
      { dishName: '均衡午餐', items: ['三文鱼', '藜麦', '菠菜'] },
    ],
    '晚餐': [
      { dishName: '轻食晚餐', items: ['三文鱼', '藜麦', '西兰花'] },
      { dishName: '蛋白晚餐', items: ['鸡胸肉', '米饭', '菠菜'] },
    ],
    '加餐': [
      { dishName: '训练后加餐', items: ['蛋白粉', '香蕉'] },
      { dishName: '坚果加餐', items: ['杏仁', '蛋白粉'] },
    ],
  };

  const preset = presets[randomMeal][Math.floor(Math.random() * presets[randomMeal].length)];
  const items = preset.items.map((name) => mockFoodDatabase[name]);

  return {
    mealType: randomMeal,
    items,
    dishName: preset.dishName,
  };
}

export function calculateDailyIntake(entries: DietEntry[]): DailyIntake {
  const intake: DailyIntake = {
    calories: 0,
    protein: 0,
    animalProtein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
  };

  for (const entry of entries) {
    for (const item of entry.items) {
      intake.calories += item.calories;
      intake.protein += item.protein;
      intake.animalProtein += item.animalProtein;
      intake.carbs += item.carbs;
      intake.fat += item.fat;
      intake.fiber += item.fiber;
    }
  }

  return intake;
}

export function assessTrainingFit(
  intake: DailyIntake,
  totalVolume: number,
  completedSets: number,
  _totalSets: number,
): TrainingFitAssessment {
  let intensity: 'high' | 'medium' | 'low';
  if (totalVolume >= 8000 || completedSets >= 15) {
    intensity = 'high';
  } else if (totalVolume >= 3000 || completedSets >= 8) {
    intensity = 'medium';
  } else {
    intensity = 'low';
  }

  const proteinTargetByIntensity: Record<string, number> = {
    high: 180,
    medium: 150,
    low: 120,
  };
  const calorieTargetByIntensity: Record<string, number> = {
    high: 2800,
    medium: 2400,
    low: 2000,
  };

  const targetProtein = proteinTargetByIntensity[intensity];
  const targetCalories = calorieTargetByIntensity[intensity];

  const proteinGap = targetProtein - intake.protein;
  const calorieGap = targetCalories - intake.calories;

  let score = 60;

  const proteinRatio = intake.protein / targetProtein;
  if (proteinRatio >= 0.9 && proteinRatio <= 1.2) score += 20;
  else if (proteinRatio >= 0.7) score += 10;
  else if (proteinRatio >= 0.5) score += 5;

  const calorieRatio = intake.calories / targetCalories;
  if (calorieRatio >= 0.85 && calorieRatio <= 1.15) score += 15;
  else if (calorieRatio >= 0.7) score += 8;
  else if (calorieRatio >= 0.5) score += 3;

  if (intake.fiber >= 20) score += 5;

  score = Math.min(100, Math.max(40, score));

  const suggestions: string[] = [];
  let summary = '';

  const intensityLabel: Record<string, string> = {
    high: '高强度',
    medium: '中等强度',
    low: '低强度',
  };

  if (proteinGap > 10) {
    suggestions.push(
      `今日进行了${intensityLabel[intensity]}力量训练，当前蛋白质摄入尚有 ${Math.round(proteinGap)}g 缺口，建议睡前补充优质蛋白以促进肌肉修复`,
    );
  } else if (proteinGap < -20) {
    suggestions.push('蛋白质摄入略超标，注意控制蛋白质量即可，避免额外热量堆积');
  } else {
    suggestions.push('蛋白质摄入充足，蛋白质质量搭配合理，继续保持');
  }

  if (calorieGap > 200) {
    suggestions.push(`热量摄入低于目标约 ${Math.round(calorieGap)} kcal，可适当增加碳水补充能量`);
  } else if (calorieGap < -300) {
    suggestions.push('热量摄入偏高，若目标控制体脂请注意总热量');
  }

  if (intake.fiber < 15) {
    suggestions.push('膳食纤维摄入偏低，建议增加蔬菜、全谷物和坚果');
  }

  if (intake.animalProtein / intake.protein < 0.5 && intake.protein > 0) {
    suggestions.push('优质动物蛋白占比偏低，建议增加鸡胸、鱼虾、鸡蛋等优质蛋白来源');
  }

  summary = `今日训练强度为${intensityLabel[intensity]}，当前饮食适配度评分 ${score} 分。`;

  return {
    intensity,
    score,
    summary,
    suggestions,
    proteinGap: Math.round(proteinGap),
    calorieGap: Math.round(calorieGap),
  };
}
