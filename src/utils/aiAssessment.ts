import type { Exercise, AIAssessment, MuscleDistribution } from '@/types';

const muscleColors: Record<string, string> = {
  '胸部': 'from-rose-400 to-pink-400',
  '背部': 'from-emerald-400 to-teal-400',
  '肩部': 'from-amber-400 to-orange-400',
  '腿部': 'from-cyan-400 to-blue-400',
  '手臂': 'from-violet-400 to-purple-400',
  '核心': 'from-yellow-400 to-amber-400',
};

function getMuscleColor(muscle: string): string {
  return muscleColors[muscle] || 'from-slate-400 to-slate-500';
}

export function generateAIAssessment(exercises: Exercise[]): AIAssessment {
  const totalSets = exercises.reduce((sum, e) => sum + e.sets.length, 0);
  const completedSets = exercises.reduce(
    (sum, e) => sum + e.sets.filter((s) => s.completed).length,
    0,
  );
  const totalVolume = exercises.reduce(
    (sum, e) => sum + e.sets.reduce((s, set) => s + set.weight * set.reps, 0),
    0,
  );
  const exerciseCount = exercises.length;

  const muscleVolumeMap = new Map<string, number>();
  for (const ex of exercises) {
    const exVolume = ex.sets.reduce((s, set) => s + set.weight * set.reps, 0);
    const current = muscleVolumeMap.get(ex.muscle) || 0;
    muscleVolumeMap.set(ex.muscle, current + exVolume);
  }

  const muscleDistribution: MuscleDistribution[] = Array.from(muscleVolumeMap.entries())
    .map(([muscle, volume]) => ({
      muscle,
      volume,
      percentage: totalVolume > 0 ? Math.round((volume / totalVolume) * 100) : 0,
      color: getMuscleColor(muscle),
    }))
    .sort((a, b) => b.volume - a.volume);

  const dominantMuscle = muscleDistribution[0];
  const hasImbalance = dominantMuscle && dominantMuscle.percentage > 45 && muscleDistribution.length > 1;

  const highlights: string[] = [];
  const warnings: string[] = [];
  const suggestions: string[] = [];

  if (totalVolume >= 10000) {
    highlights.push('训练容量充足，保持高强度训练节奏');
  } else if (totalVolume >= 5000) {
    highlights.push('训练量适中，完成度良好');
  } else {
    warnings.push('今日训练容量偏低，建议适当增加组数或重量');
  }

  if (completedSets === totalSets && totalSets > 0) {
    highlights.push('所有计划组数全部完成，执行力满分 🔥');
  } else if (completedSets / totalSets >= 0.7) {
    highlights.push('完成率较高，继续保持');
  } else {
    warnings.push('完成率不足 70%，注意训练节奏');
  }

  if (muscleDistribution.length >= 3) {
    highlights.push('涉及多个肌群，训练较为全面');
  } else if (muscleDistribution.length === 1) {
    warnings.push(`今日仅训练了${dominantMuscle?.muscle}，建议搭配其他肌群`);
  }

  if (hasImbalance && dominantMuscle) {
    warnings.push(
      `${dominantMuscle.muscle}训练占比过高（${dominantMuscle.percentage}%），需注意肌群平衡`,
    );
    const suggestionMap: Record<string, string> = {
      '胸部': '胸肌训练负荷较大，肱三头肌参与过多，建议明日安排背部或下肢训练，避免过度训练造成肩关节压力',
      '背部': '背部训练量较大，注意菱形肌与下背的恢复，建议明日搭配胸部或核心训练',
      '腿部': '下肢训练强度很高，建议明日安排上肢训练，给腿部足够恢复时间',
      '肩部': '肩部训练占比较高，注意肩袖肌群的热身与放松，建议明日安排下肢或核心',
    };
    suggestions.push(suggestionMap[dominantMuscle.muscle] || `建议适当减少${dominantMuscle.muscle}训练量，均衡发展`);
  } else {
    suggestions.push('肌群分布较为均衡，继续保持当前训练安排');
  }

  if (totalVolume > 0) {
    suggestions.push('训练后 30 分钟内补充蛋白质和碳水，促进肌肉修复');
  }

  suggestions.push('保证 7-8 小时睡眠，肌肉在休息中生长');

  let score = 60;
  if (totalVolume >= 10000) score += 15;
  else if (totalVolume >= 5000) score += 10;
  else if (totalVolume >= 2000) score += 5;

  if (totalSets > 0) {
    const completionRate = completedSets / totalSets;
    if (completionRate >= 0.9) score += 15;
    else if (completionRate >= 0.7) score += 10;
    else if (completionRate >= 0.5) score += 5;
  }

  if (muscleDistribution.length >= 3) score += 10;
  else if (muscleDistribution.length >= 2) score += 5;

  if (hasImbalance) score -= 10;
  if (warnings.length >= 3) score -= 5;

  score = Math.min(100, Math.max(40, score));

  let summary = '';
  if (score >= 85) {
    summary = `今日训练质量非常出色！${totalVolume.toLocaleString()}kg 总容量，${exerciseCount} 个动作，展现了强大的执行力。`;
  } else if (score >= 70) {
    summary = `今日训练表现不错，${totalVolume.toLocaleString()}kg 总容量，${completedSets}/${totalSets} 组完成，继续加油。`;
  } else {
    summary = `今日训练已完成 ${completedSets}/${totalSets} 组，总容量 ${totalVolume.toLocaleString()}kg，期待下次更好的表现。`;
  }

  return {
    totalVolume,
    exerciseCount,
    totalSets,
    completedSets,
    muscleDistribution,
    summary,
    suggestions,
    score,
    highlights,
    warnings,
  };
}
