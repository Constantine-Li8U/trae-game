import type { ExerciseTemplate, DietEntry } from '@/types';

export const exerciseTemplates: ExerciseTemplate[] = [
  {
    id: 'bench-press',
    name: '杠铃卧推',
    muscle: '胸部',
    tips: [
      '沉肩收腹，肩胛骨收紧贴紧凳面',
      '大臂与躯干夹角约 45°，避免外展过大',
      '控制离心收缩，底部轻触胸口后匀速推起',
    ],
  },
  {
    id: 'squat',
    name: '杠铃深蹲',
    muscle: '腿部',
    tips: [
      '双脚与肩同宽或略宽，脚尖外展约 30°',
      '下蹲时膝盖跟随脚尖方向，保持腰背挺直',
      '蹲至大腿与地面平行，发力站起时不要锁膝',
    ],
  },
  {
    id: 'deadlift',
    name: '硬拉',
    muscle: '背部',
    tips: [
      '杠铃紧贴胫骨，重心落在脚中偏后',
      '启动时先伸膝再伸髋，保持背部中立',
      '顶端夹紧臀部，下放时同样控制节奏',
    ],
  },
  {
    id: 'pull-up',
    name: '引体向上',
    muscle: '背部',
    tips: [
      '握距略宽于肩，启动前先下沉肩胛',
      '拉至胸口接近单杠，感受背阔肌收缩',
      '下放时控制速度，不要完全放松肩膀',
    ],
  },
  {
    id: 'shoulder-press',
    name: '坐姿肩推',
    muscle: '肩部',
    tips: [
      '坐直靠背，核心收紧避免腰部过度反弓',
      '推至手臂接近伸直但不锁肘，控制在顶端',
      '下放至耳朵两侧高度，保持肘关节朝前',
    ],
  },
  {
    id: 'dumbbell-fly',
    name: '哑铃飞鸟',
    muscle: '胸部',
    tips: [
      '微曲手肘，全程保持角度基本不变',
      '下放时感受胸肌拉伸，最低点略低于身体',
      '合拢时想象拥抱大树，顶峰收缩 1 秒',
    ],
  },
  {
    id: 'barbell-row',
    name: '杠铃划船',
    muscle: '背部',
    tips: [
      '俯身约 45°，腰背挺直，膝盖微屈',
      '拉至下腹部，挤压肩胛骨收缩背阔肌',
      '下放时控制速度，充分伸展背阔肌',
    ],
  },
  {
    id: 'leg-press',
    name: '腿举',
    muscle: '腿部',
    tips: [
      '双脚踩在踏板中上部，与肩同宽',
      '下放至大腿接近胸部，不要抬臀',
      '发力时脚跟用力蹬出，膝盖不锁死',
    ],
  },
];

export const dietData: DietEntry[] = [
  {
    id: 'd1',
    meal: '早餐',
    items: [
      { name: '燕麦粥', calories: 280, protein: 10, carbs: 50, fat: 5, fiber: 8, animalProtein: 0 },
      { name: '水煮蛋 2个', calories: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, animalProtein: 12 },
      { name: '香蕉', calories: 105, protein: 1, carbs: 27, fat: 0, fiber: 3, animalProtein: 0 },
    ],
  },
  {
    id: 'd2',
    meal: '午餐',
    items: [
      { name: '糙米饭', calories: 220, protein: 5, carbs: 45, fat: 2, fiber: 4, animalProtein: 0 },
      { name: '鸡胸肉', calories: 165, protein: 31, carbs: 0, fat: 4, fiber: 0, animalProtein: 31 },
      { name: '西兰花', calories: 55, protein: 4, carbs: 11, fat: 0, fiber: 5, animalProtein: 0 },
    ],
  },
  {
    id: 'd3',
    meal: '加餐',
    items: [
      { name: '蛋白粉', calories: 120, protein: 24, carbs: 3, fat: 1, fiber: 1, animalProtein: 24 },
      { name: '杏仁', calories: 160, protein: 6, carbs: 6, fat: 14, fiber: 4, animalProtein: 0 },
    ],
  },
  {
    id: 'd4',
    meal: '晚餐',
    items: [
      { name: '三文鱼', calories: 200, protein: 22, carbs: 0, fat: 12, fiber: 0, animalProtein: 22 },
      { name: '藜麦', calories: 222, protein: 8, carbs: 39, fat: 4, fiber: 5, animalProtein: 0 },
      { name: '菠菜沙拉', calories: 50, protein: 3, carbs: 7, fat: 1, fiber: 2, animalProtein: 0 },
    ],
  },
];
