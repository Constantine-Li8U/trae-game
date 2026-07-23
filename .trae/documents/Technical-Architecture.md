# 健身与饮食记录软件 Demo — 技术架构文档

## 1. 架构设计
```mermaid
flowchart TD
    A["用户浏览器"] --> B["React + Vite 前端应用"]
    B --> C["Tailwind CSS 样式系统"]
    B --> D["本地 Mock 数据"]
```

## 2. 技术说明
- **前端框架**：React 18 + Vite
- **样式方案**：Tailwind CSS 3（CDN 引入，便于 Demo 直接运行）
- **构建工具**：Vite
- **后端**：无，使用本地静态 Mock 数据
- **数据库**：无

## 3. 路由定义
本项目为单页应用，使用顶部 Tab 进行视图切换，暂不配置多路由。

| 路由 | 用途 |
|------|------|
| / | 应用首页，展示 Tab 与对应内容 |

## 4. API 定义
无后端 API，全部使用本地静态数据。

## 5. 数据模型
### 5.1 训练记录
```typescript
interface WorkoutItem {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: number;
  weight: number; // kg
  completed: boolean;
}
```

### 5.2 饮食记录
```typescript
interface FoodItem {
  name: string;
  calories: number;
  protein: number; // g
  carbs: number;   // g
  fat: number;     // g
}

interface DietEntry {
  id: string;
  meal: '早餐' | '午餐' | '晚餐' | '加餐';
  items: FoodItem[];
}
```

## 6. 组件结构
```
src/
├── App.jsx              # 根组件，维护 activeTab 状态
├── components/
│   ├── Tabs.jsx         # 顶部 Tab 切换组件
│   ├── WorkoutTab.jsx   # 训练记录内容
│   └── DietTab.jsx      # 饮食记录内容
├── data/
│   └── mockData.js      # 训练与饮食 Mock 数据
└── main.jsx             # 应用入口
```
