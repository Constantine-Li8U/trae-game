export interface ExerciseItem {
  id: string;
  name: string;
  category: string;
  body_part: string;
  equipment: string;
  instructions: {
    en: string;
    zh?: string;
    [key: string]: string | undefined;
  };
  instruction_steps: {
    en: string[];
    zh?: string[];
    [key: string]: string[] | undefined;
  };
  muscle_group: string;
  secondary_muscles: string[];
  target: string;
  image: string | null;
  gif_url: string | null;
  media_id: string | null;
  created_at: string;
  attribution?: string;
}

const categoryMap: Record<string, string> = {
  chest: '胸部',
  back: '背部',
  shoulders: '肩部',
  'upper arms': '手臂',
  'lower arms': '前臂',
  'upper legs': '腿部',
  'lower legs': '小腿',
  waist: '核心',
  cardio: '有氧',
  neck: '颈部',
};

const equipmentMap: Record<string, string> = {
  'body weight': '自重',
  dumbbell: '哑铃',
  barbell: '杠铃',
  cable: '绳索',
  'leverage machine': '固定器械',
  band: '弹力带',
  'smith machine': '史密斯机',
  kettlebell: '壶铃',
  weighted: '负重',
  'stability ball': '健身球',
  'ez barbell': 'EZ杆',
  'bodyweight': '自重',
};

const targetMuscleMap: Record<string, string> = {
  abs: '腹肌',
  biceps: '肱二头肌',
  triceps: '肱三头肌',
  'pectoralis major': '胸大肌',
  lats: '背阔肌',
  delts: '三角肌',
  glutes: '臀大肌',
  quadriceps: '股四头肌',
  hamstrings: '腘绳肌',
  calves: '小腿肌',
  trapezius: '斜方肌',
  forearms: '前臂肌',
  obliques: '腹斜肌',
  'lower back': '下背',
};

const commonZhNames: Record<string, string> = {
  'barbell bench press': '杠铃卧推',
  'barbell full squat': '杠铃深蹲',
  'barbell deadlift': '杠铃硬拉',
  'dumbbell bench press': '哑铃卧推',
  'dumbbell biceps curl': '哑铃二头弯举',
  'dumbbell lateral raise': '哑铃侧平举',
  'pull-up': '引体向上',
  'chin-up': '窄握引体向上',
  'push-up': '俯卧撑',
  'lat pulldown': '高位下拉',
  'seated cable row': '坐姿绳索划船',
  'overhead press': ' overhead press',
  'military press': '站姿推举',
  'leg press': '腿举',
  'leg curl': '腿弯举',
  'leg extension': '腿屈伸',
  'plank': '平板支撑',
  'crunch': '卷腹',
  'sit-up': '仰卧起坐',
  'squat': '深蹲',
  'deadlift': '硬拉',
  'bench press': '卧推',
  'shoulder press': '肩推',
  'biceps curl': '二头弯举',
  'triceps dip': '三头肌下撑',
  'triceps pushdown': '绳索下压',
  'lateral raise': '侧平举',
  'front raise': '前平举',
  'rear delt fly': '反向飞鸟',
  'chest fly': '飞鸟',
  'incline bench press': '上斜卧推',
  'decline bench press': '下斜卧推',
  'romanian deadlift': '罗马尼亚硬拉',
  'bulgarian split squat': '保加利亚分腿蹲',
  'lunge': '箭步蹲',
  'hip thrust': '臀推',
  'glute bridge': '臀桥',
  'calf raise': '提踵',
  'russian twist': '俄罗斯转体',
  'leg raise': '举腿',
  'hanging leg raise': '悬垂举腿',
  'jump squat': '跳蹲',
  'burpee': '波比跳',
  'mountain climber': '登山跑',
  'jumping jack': '开合跳',
  'running': '跑步',
  'rowing': '划船',
  'skull crusher': '碎颅者',
  'preacher curl': '牧师凳弯举',
  'hammer curl': '锤式弯举',
  'concentration curl': '集中弯举',
  'cable crossover': '绳索夹胸',
  'pec deck': '蝴蝶机夹胸',
  't-bar row': 'T杠划船',
  'bent-over row': '俯身划船',
  'face pull': '面拉',
  'arnold press': '阿诺德推举',
  'upright row': '直立划船',
  'shrug': '耸肩',
  'good morning': '早安式',
  'hyperextension': '挺身',
  'glute-ham raise': '臀腿弯举',
  'sissy squat': '西施蹲',
  'hack squat': '哈克深蹲',
  'goblet squat': '杯式深蹲',
  'pistol squat': '单腿深蹲',
  'box jump': '跳箱',
  'step-up': '台阶上步',
  'walking lunge': '行走箭步蹲',
  'reverse lunge': '反向箭步蹲',
  'side lunge': '侧弓步',
  'glute kickback': '臀后踢',
  'donkey kick': '驴踢',
  'fire hydrant': '消防栓式',
  'clamshell': '蚌式',
  'side plank': '侧平板',
  'hollow body hold': '空心体保持',
  'superman': '超人式',
  'bird dog': '鸟狗式',
  'dead bug': '死虫式',
  'paloff press': '帕洛夫推举',
  'cable crunch': '绳索卷腹',
  'wood chop': '伐木',
};

export function getCategoryLabel(category: string): string {
  return categoryMap[category] || category;
}

export function getEquipmentLabel(equipment: string): string {
  return equipmentMap[equipment] || equipment;
}

export function getTargetMuscleLabel(target: string): string {
  return targetMuscleMap[target] || target;
}

let exerciseCache: ExerciseItem[] | null = null;

export async function loadExercises(): Promise<ExerciseItem[]> {
  if (exerciseCache) return exerciseCache;
  try {
    const res = await fetch('/exercises.json');
    const data = await res.json();
    exerciseCache = data as ExerciseItem[];
    return exerciseCache;
  } catch (e) {
    console.error('Failed to load exercises:', e);
    return [];
  }
}

export function getExerciseCategories(exercises: ExerciseItem[]): string[] {
  const set = new Set(exercises.map((e) => e.category));
  return Array.from(set).sort();
}

export interface FilterOptions {
  keyword: string;
  category: string | null;
  limit?: number;
}

export function filterExercises(
  exercises: ExerciseItem[],
  options: FilterOptions,
): ExerciseItem[] {
  const { keyword, category, limit = 30 } = options;
  const kw = keyword.trim().toLowerCase();

  let result = exercises;

  if (category) {
    result = result.filter((e) => e.category === category);
  }

  if (kw) {
    result = result.filter((e) => {
      const zhName = getZhName(e).toLowerCase();
      const nameMatch = e.name.toLowerCase().includes(kw);
      const zhMatch = zhName.includes(kw);
      const muscleMatch =
        e.muscle_group.toLowerCase().includes(kw) ||
        e.target.toLowerCase().includes(kw) ||
        e.category.toLowerCase().includes(kw) ||
        getCategoryLabel(e.category).includes(kw) ||
        getTargetMuscleLabel(e.target).includes(kw);
      const equipMatch =
        e.equipment.toLowerCase().includes(kw) ||
        getEquipmentLabel(e.equipment).includes(kw);
      const secondaryMatch = e.secondary_muscles.some((m) =>
        m.toLowerCase().includes(kw),
      );
      return nameMatch || zhMatch || muscleMatch || equipMatch || secondaryMatch;
    });
  }

  return result.slice(0, limit);
}

function generateZhName(exercise: ExerciseItem): string {
  const lowerName = exercise.name.toLowerCase();
  if (commonZhNames[lowerName]) {
    return commonZhNames[lowerName];
  }
  const equip = getEquipmentLabel(exercise.equipment);
  const targetLabel = getTargetMuscleLabel(exercise.target);
  const cat = getCategoryLabel(exercise.category);

  const simplePatterns = [
    { pattern: /^barbell (.+)$/, template: '杠铃$1' },
    { pattern: /^dumbbell (.+)$/, template: '哑铃$1' },
    { pattern: /^kettlebell (.+)$/, template: '壶铃$1' },
    { pattern: /^cable (.+)$/, template: '绳索$1' },
    { pattern: /^smith machine (.+)$/, template: '史密斯机$1' },
    { pattern: /^seated (.+)$/, template: '坐姿$1' },
    { pattern: /^standing (.+)$/, template: '站姿$1' },
    { pattern: /^lying (.+)$/, template: '仰卧$1' },
    { pattern: /^bent-over (.+)$/, template: '俯身$1' },
    { pattern: /^incline (.+)$/, template: '上斜$1' },
    { pattern: /^decline (.+)$/, template: '下斜$1' },
  ];

  for (const { pattern, template } of simplePatterns) {
    const match = lowerName.match(pattern);
    if (match) {
      const rest = match[1];
      const commonRest = commonZhNames[rest];
      if (commonRest) {
        return template.replace('$1', commonRest);
      }
    }
  }

  if (lowerName.includes('press')) {
    if (lowerName.includes('bench')) return `${equip}卧推`;
    if (lowerName.includes('shoulder') || lowerName.includes('overhead'))
      return `${equip}肩推`;
    if (lowerName.includes('military')) return `${equip}站姿推举`;
    return `${equip}推举`;
  }
  if (lowerName.includes('curl') && lowerName.includes('bicep')) return `${equip}二头弯举`;
  if (lowerName.includes('curl')) return `${equip}弯举`;
  if (lowerName.includes('row')) return `${equip}划船`;
  if (lowerName.includes('squat')) return `${equip}深蹲`;
  if (lowerName.includes('deadlift')) return `${equip}硬拉`;
  if (lowerName.includes('fly') && lowerName.includes('chest')) return `${equip}飞鸟`;
  if (lowerName.includes('raise')) return `${equip}侧平举`;
  if (lowerName.includes('pushdown') && lowerName.includes('tricep')) return `${equip}三头下压`;
  if (lowerName.includes('dip')) return `${equip}臂屈伸`;
  if (lowerName.includes('crunch')) return '卷腹';
  if (lowerName.includes('plank')) return '平板支撑';
  if (lowerName.includes('lunge')) return '箭步蹲';
  if (lowerName.includes('leg press')) return '腿举';
  if (lowerName.includes('leg curl')) return '腿弯举';
  if (lowerName.includes('leg extension')) return '腿屈伸';
  if (lowerName.includes('calf raise')) return '提踵';
  if (lowerName.includes('pull-up') || lowerName.includes('pull up')) return '引体向上';
  if (lowerName.includes('push-up') || lowerName.includes('push up')) return '俯卧撑';
  if (lowerName.includes('lat pulldown')) return '高位下拉';

  if (targetLabel && targetLabel !== cat) return `${equip}${targetLabel}训练`;
  return `${equip}${cat}训练`;
}

export function getZhName(exercise: ExerciseItem): string {
  return generateZhName(exercise);
}

export function getZhTips(exercise: ExerciseItem): string[] {
  const steps = exercise.instruction_steps.zh;
  if (steps && steps.length > 0) {
    return steps.slice(0, 4);
  }
  const en = exercise.instruction_steps.en;
  return en.slice(0, 4);
}

export function getZhInstruction(exercise: ExerciseItem): string {
  return exercise.instructions.zh || exercise.instructions.en;
}

export function getExerciseImageUrl(exercise: ExerciseItem): string | null {
  if (exercise.image) {
    return `/${exercise.image}`;
  }
  return null;
}

export function getExerciseGifUrl(exercise: ExerciseItem): string | null {
  if (exercise.gif_url) {
    return `/${exercise.gif_url}`;
  }
  return null;
}

export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export interface ExerciseGuideData {
  name: string;
  zhName: string;
  category: string;
  categoryLabel: string;
  target: string;
  targetLabel: string;
  equipment: string;
  equipmentLabel: string;
  secondaryMuscles: string[];
  secondaryMuscleLabels: string[];
  tips: string[];
  fullInstruction: string;
  imageUrl: string | null;
  gifUrl: string | null;
}

export function toGuideData(exercise: ExerciseItem): ExerciseGuideData {
  const zhName = getZhName(exercise);
  const categoryLabel = getCategoryLabel(exercise.category);
  const targetLabel = getTargetMuscleLabel(exercise.target);
  const equipmentLabel = getEquipmentLabel(exercise.equipment);
  const secondaryMuscleLabels = exercise.secondary_muscles.map((m) => getTargetMuscleLabel(m));
  const tips = getZhTips(exercise);
  const fullInstruction = getZhInstruction(exercise);
  const imageUrl = getExerciseImageUrl(exercise);
  const gifUrl = getExerciseGifUrl(exercise);

  return {
    name: exercise.name,
    zhName,
    category: exercise.category,
    categoryLabel,
    target: exercise.target,
    targetLabel,
    equipment: exercise.equipment,
    equipmentLabel,
    secondaryMuscles: exercise.secondary_muscles,
    secondaryMuscleLabels,
    tips,
    fullInstruction,
    imageUrl,
    gifUrl,
  };
}
