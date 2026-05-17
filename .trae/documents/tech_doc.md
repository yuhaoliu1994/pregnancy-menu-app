## 1. Architecture Design

```mermaid
flowchart TD
    A[用户浏览器] --> B[React Frontend]
    B --> C[React Router]
    B --> D[Supabase]
    
    subgraph Frontend Components
        E[首页组件]
        F[随机推荐页]
        G[精准筛选页]
        H[筛选结果页]
        I[菜品详情页]
        J[禁忌食材页]
        K[收藏页]
    end
    
    subgraph Supabase
        L[DISHES 菜谱表]
        M[FORBIDDEN_FOOD 禁忌食材表]
        N[USER_FAVORITES 用户收藏表]
        O[USER_HISTORY 用户浏览历史表]
    end
    
    C --> E
    C --> F
    C --> G
    C --> H
    C --> I
    C --> J
    C --> K
    
    B --> L
    B --> M
    B --> N
    B --> O
```

## 2. Technology Description
- **Frontend**: React@18 + TypeScript + TailwindCSS@3
- **Initialization Tool**: vite-init
- **Routing**: react-router-dom@6
- **State Management**: Zustand
- **Icons**: lucide-react
- **Backend**: Supabase (PostgreSQL database)
- **Database**: Supabase PostgreSQL (存储100+菜谱数据)

## 3. Route Definitions
| Route | Path | Component | Purpose |
|-------|------|-----------|---------|
| Home | `/` | HomePage | 首页入口，搜索、一键随机、精准筛选 |
| Random | `/random` | RandomPage | 随机推荐菜品 |
| Filter | `/filter` | FilterPage | 精准筛选页面 |
| Results | `/results` | ResultsPage | 筛选结果展示 |
| Detail | `/detail/:id` | DetailPage | 菜品详情 |
| Forbidden | `/forbidden` | ForbiddenPage | 禁忌食材查询 |
| Favorites | `/favorites` | FavoritesPage | 我的收藏 |

## 4. API Definitions

### 4.1 数据类型定义

```typescript
interface Dish {
  id: string;
  name: string;
  image: string;
  stages: string[]; // 适配阶段 ['孕早期', '孕中期', '孕晚期', '月子期']
  taste: string[]; // 口味 ['清淡', '微辣', '酸甜', '咸鲜', '不辣', '少油少盐']
  duration: string; // 烹饪时长
  difficulty: '简单' | '中等';
  ingredients: {
    main: { name: string; amount: string }[];
    auxiliary: { name: string; amount: string }[];
  };
  steps: string[];
  nutrition: {
    name: string;
    value: string;
    description: string;
  }[];
  tags: string[]; // 营养标签 ['高钙', '补叶酸', '补铁', '高蛋白']
  views: number; // 浏览量
  favorites: number; // 收藏数
  created_at: string;
}

interface ForbiddenFood {
  id: string;
  name: string;
  reason: string;
  risk: '高风险' | '中风险'; // 风险等级
  created_at: string;
}

interface UserFavorite {
  id: string;
  user_id: string;
  dish_id: string;
  created_at: string;
}

interface UserHistory {
  id: string;
  user_id: string;
  dish_id: string;
  viewed_at: string;
}
```

### 4.2 API端点

| 端点 | 方法 | 描述 |
|------|------|------|
| /api/dishes | GET | 获取菜谱列表（支持筛选） |
| /api/dishes/:id | GET | 获取单道菜品详情 |
| /api/dishes/random | GET | 获取随机菜品 |
| /api/forbidden | GET | 获取禁忌食材列表 |
| /api/favorites | GET | 获取用户收藏 |
| /api/favorites | POST | 添加收藏 |
| /api/favorites/:id | DELETE | 删除收藏 |
| /api/history | POST | 添加浏览历史 |

## 5. Server Architecture Diagram
```mermaid
flowchart LR
    A[前端应用] --> B[Supabase API]
    B --> C[PostgreSQL数据库]
    
    subgraph 数据库表
        D[dishes - 菜谱表]
        E[forbidden_food - 禁忌食材表]
        F[user_favorites - 用户收藏表]
        G[user_history - 用户浏览历史表]
    end
    
    C --> D
    C --> E
    C --> F
    C --> G
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    DISHES {
        uuid id PK
        varchar name
        varchar image
        text[] stages
        text[] taste
        varchar duration
        varchar difficulty
        json ingredients
        text[] steps
        json nutrition
        text[] tags
        int4 views
        int4 favorites
        timestamptz created_at
    }
    
    FORBIDDEN_FOOD {
        uuid id PK
        varchar name
        text reason
        varchar risk
        timestamptz created_at
    }
    
    USER_FAVORITES {
        uuid id PK
        uuid user_id FK
        uuid dish_id FK
        timestamptz created_at
    }
    
    USER_HISTORY {
        uuid id PK
        uuid user_id FK
        uuid dish_id FK
        timestamptz viewed_at
    }
    
    USER_FAVORITES }o--|| DISHES : references
    USER_HISTORY }o--|| DISHES : references
```

### 6.2 数据定义语言 (DDL)

```sql
-- 菜谱表
CREATE TABLE dishes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  image VARCHAR(500),
  stages TEXT[] NOT NULL,
  taste TEXT[] NOT NULL,
  duration VARCHAR(50),
  difficulty VARCHAR(20) CHECK (difficulty IN ('简单', '中等')),
  ingredients JSONB NOT NULL,
  steps TEXT[] NOT NULL,
  nutrition JSONB NOT NULL,
  tags TEXT[],
  views INTEGER DEFAULT 0,
  favorites INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 禁忌食材表
CREATE TABLE forbidden_food (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  reason TEXT NOT NULL,
  risk VARCHAR(20) CHECK (risk IN ('高风险', '中风险')) DEFAULT '高风险',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 用户收藏表
CREATE TABLE user_favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  dish_id UUID NOT NULL REFERENCES dishes(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, dish_id)
);

-- 用户浏览历史表
CREATE TABLE user_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  dish_id UUID NOT NULL REFERENCES dishes(id),
  viewed_at TIMESTAMPTZ DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_dishes_stages ON dishes USING gin(stages);
CREATE INDEX idx_dishes_taste ON dishes USING gin(taste);
CREATE INDEX idx_dishes_name ON dishes(name);
CREATE INDEX idx_user_favorites_user ON user_favorites(user_id);
CREATE INDEX idx_user_history_user ON user_history(user_id);
```

### 6.3 初始数据说明
- **菜谱数据**：100+道安全菜谱，覆盖孕早期、孕中期、孕晚期、月子期各阶段
- **禁忌食材数据**：30+种常见禁忌食材及原因说明
- **用户数据**：用户收藏和浏览历史存储在数据库，关联用户ID

## 7. Project Structure
```
src/
├── components/          # 通用组件
│   ├── Header.tsx       # 顶部导航
│   ├── SearchBar.tsx    # 搜索框
│   ├── DishCard.tsx     # 菜品卡片
│   ├── Loading.tsx      # 加载组件
│   └── ...
├── pages/               # 页面组件
│   ├── HomePage.tsx     # 首页
│   ├── RandomPage.tsx   # 随机推荐页
│   ├── FilterPage.tsx   # 精准筛选页
│   ├── ResultsPage.tsx  # 筛选结果页
│   ├── DetailPage.tsx   # 菜品详情页
│   ├── ForbiddenPage.tsx# 禁忌食材页
│   └── FavoritesPage.tsx# 收藏页
├── supabase/            # Supabase配置
│   └── client.ts        # Supabase客户端
├── store/               # 状态管理
│   └── useStore.ts      # Zustand store
├── utils/               # 工具函数
│   └── helpers.ts       # 辅助函数
├── types/               # 类型定义
│   └── index.ts         # 数据类型
├── App.tsx              # 主应用组件
├── main.tsx             # 入口文件
└── index.css            # 全局样式
```

## 8. 核心功能实现逻辑

### 8.1 一键随机
- 使用Supabase查询随机抽取一道菜品
- 排除用户今日已查看过的菜品
- 每日最多随机10次（前端限制）

### 8.2 精准筛选
- 阶段为必选项，口味为可选项
- 使用Supabase的数组包含查询进行筛选
- 支持多选口味，使用OR条件

### 8.3 收藏功能
- 使用Supabase的用户认证系统
- 收藏数据存储在user_favorites表
- 支持收藏/取消收藏切换

### 8.4 搜索功能
- 使用Supabase的全文搜索或LIKE查询
- 搜索菜品名称、食材
- 搜索结果按匹配度排序

### 8.5 浏览历史
- 自动记录用户查看过的菜品
- 存储在user_history表
- 用于避免重复随机推荐

## 9. 菜谱数据量说明
- **总菜谱数**: 100+道
- **各阶段分布**:
  - 孕早期: 25+道
  - 孕中期: 30+道
  - 孕晚期: 25+道
  - 月子期: 25+道
- **口味覆盖**: 清淡、微辣、酸甜、咸鲜、不辣、少油少盐
- **营养标签**: 高钙、补叶酸、补铁、高蛋白、补气血等
