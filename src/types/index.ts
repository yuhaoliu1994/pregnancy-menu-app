export interface Dish {
  id: string;
  name: string;
  image: string;
  stages: string[];
  taste: string[];
  duration: string;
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
  tags: string[];
  views: number;
  favorites: number;
  created_at?: string;
}

export interface ForbiddenFood {
  id: string;
  name: string;
  reason: string;
  risk: '高风险' | '中风险';
  created_at?: string;
}

export interface UserFavorite {
  id: string;
  user_id: string;
  dish_id: string;
  created_at: string;
}

export interface UserHistory {
  id: string;
  user_id: string;
  dish_id: string;
  viewed_at: string;
}

export type StageType = '孕早期' | '孕中期' | '孕晚期' | '月子期';

export type TasteType = '清淡' | '微辣' | '酸甜' | '咸鲜' | '不辣' | '少油少盐';

export type SortType = 'nutrition' | 'popular';
