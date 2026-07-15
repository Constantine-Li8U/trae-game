import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const API_KEY = process.env.QINIU_API_KEY;
const BASE_URL = process.env.QINIU_BASE_URL || 'https://api.qnaigc.com/v1';
const TEXT_MODEL = process.env.QINIU_MODEL || 'qwen-plus';
const VISION_MODEL = process.env.QINIU_VISION_MODEL || 'qwen-vl-plus';

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const MEAL_SYSTEM_PROMPT = `你是专业的营养师和食物识别专家。请分析用户上传的餐食图片，识别其中的食物种类和大致分量，并估算营养成分。

要求：
1. 仔细识别图片中所有可见的食物
2. 根据食物种类和分量，合理估算热量和营养成分
3. 只返回纯 JSON 数据，不要有任何额外文字、解释或 markdown 代码块标记
4. 严格按照以下 JSON 结构返回：

{
  "mealName": "识别出的餐食名称（如：鸡胸肉沙拉套餐）",
  "mealType": "早餐" | "午餐" | "晚餐" | "加餐",
  "calories": 450,
  "protein": 35,
  "animalProtein": 25,
  "fat": 12,
  "carbs": 50,
  "fiber": 8,
  "foods": [
    { "name": "食物名", "calories": 200, "protein": 20, "carbs": 10, "fat": 5, "fiber": 2, "animalProtein": 15 }
  ]
}

注意：
- calories 单位：千卡 (kcal)
- protein / animalProtein / fat / carbs / fiber 单位：克 (g)
- animalProtein 是来自动物性食物的蛋白质
- foods 数组列出所有识别出的主要食物
- 数值要合理，基于常见食物的营养数据估算`;

const WORKOUT_SYSTEM_PROMPT = `你是专业的健身教练和运动康复专家。请根据用户今日的训练数据，进行多维度分析并给出专业建议。

要求：
1. 计算今日总训练负荷（总吨位 = 重量 × 次数 的总和）
2. 分析训练动作覆盖的肌肉群，识别是否有动作重复刺激了同一肌肉群，是否存在训练不平衡
3. 评估训练强度和完成度
4. 给明日训练提供改进建议（动作调整、组数重量、部位轮换等）
5. 给今日饮食提供配合建议（蛋白质摄入、碳水补充、恢复饮食等）

只返回纯 JSON 数据，不要有任何额外文字、解释或 markdown 代码块标记，严格按照以下结构返回：

{
  "totalVolume": 1720,
  "exerciseCount": 3,
  "totalSets": 9,
  "completedSets": 7,
  "score": 82,
  "muscleDistribution": [
    { "muscle": "胸部", "volume": 600, "percentage": 35, "color": "#4ade80" }
  ],
  "summary": "今日训练整体表现不错，主要集中在胸部和肱三头肌...",
  "highlights": ["训练容量充足", "复合动作为主"],
  "warnings": ["胸部训练占比过高，建议增加背部训练平衡"],
  "suggestions": [
    "明日建议安排背部训练日，平衡前后侧肌肉",
    "蛋白质摄入建议达到 1.6g/kg 体重"
  ]
}

注意：
- totalVolume 单位：kg（总吨位）
- score 是 0-100 的综合评分
- muscleDistribution 按 volume 从高到低排序，percentage 是占总容量的百分比
- highlights 和 warnings 各 2-3 条即可
- suggestions 3-5 条，涵盖训练和饮食建议`;

async function callQiniuAPI(messages, model = TEXT_MODEL) {
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API 请求失败: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    return content;
  } catch (error) {
    console.error('七牛云 API 调用失败:', error);
    throw error;
  }
}

function parseJSONResponse(content) {
  let cleaned = content.trim();
  cleaned = cleaned.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
  cleaned = cleaned.replace(/^```\s*/i, '').replace(/\s*```$/, '');
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    cleaned = jsonMatch[0];
  }
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error('JSON 解析失败，原始内容:', content);
    throw new Error('AI 返回数据格式解析失败');
  }
}

app.post('/api/identify-meal', async (req, res) => {
  try {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ error: '缺少图片数据' });
    }

    const messages = [
      {
        role: 'system',
        content: MEAL_SYSTEM_PROMPT,
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: '请识别这张餐食图片中的食物，并返回营养分析的 JSON 数据。',
          },
          {
            type: 'image_url',
            image_url: {
              url: image,
            },
          },
        ],
      },
    ];

    const content = await callQiniuAPI(messages, VISION_MODEL);
    const result = parseJSONResponse(content);

    res.json(result);
  } catch (error) {
    console.error('识别餐食失败:', error);
    res.status(500).json({ error: error.message || '识别失败' });
  }
});

app.post('/api/workout-assess', async (req, res) => {
  try {
    const { exercises } = req.body;

    if (!exercises || !Array.isArray(exercises)) {
      return res.status(400).json({ error: '缺少训练数据' });
    }

    const workoutText = exercises.map((ex, idx) => {
      const setsText = ex.sets.map((s, i) =>
        `  第${i + 1}组: ${s.weight}kg × ${s.reps}次 ${s.completed ? '(已完成)' : '(未完成)'}`,
      ).join('\n');
      return `${idx + 1}. ${ex.zhName || ex.name} (${ex.muscle || '未知部位'})\n${setsText}`;
    }).join('\n\n');

    const userPrompt = `这是我今天的训练数据：\n\n${workoutText}\n\n请根据以上数据，生成专业的训练评估报告。`;

    const messages = [
      {
        role: 'system',
        content: WORKOUT_SYSTEM_PROMPT,
      },
      {
        role: 'user',
        content: userPrompt,
      },
    ];

    const content = await callQiniuAPI(messages);
    const result = parseJSONResponse(content);

    res.json(result);
  } catch (error) {
    console.error('训练评估失败:', error);
    res.status(500).json({ error: error.message || '评估失败' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '七牛云 AI 代理服务运行正常' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 七牛云 AI 代理服务器已启动`);
  console.log(`📍 本地地址: http://localhost:${PORT}`);
  console.log(`🔌 API 端点:`);
  console.log(`   - POST /api/identify-meal  (餐食图片识别)`);
  console.log(`   - POST /api/workout-assess  (训练评估)`);
  console.log(`   - GET  /api/health          (健康检查)`);
  console.log(`\n🛡️  API Key 已安全存储在服务端，前端不会暴露密钥\n`);
});
