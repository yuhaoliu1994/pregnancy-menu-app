import type { Dish, StageType, TasteType } from '@/types';
import { dishes } from '@/data/dishes';
import { fetchAllDishes as fetchDishesFromDB } from './supabaseHelpers';

let cachedDishes: Dish[] | null = null;

export const getAllDishes = async (): Promise<Dish[]> => {
  if (cachedDishes) return cachedDishes;
  
  try {
    const dbDishes = await fetchDishesFromDB();
    if (dbDishes.length > 0) {
      cachedDishes = dbDishes;
      return dbDishes;
    }
  } catch (error) {
    console.warn('从数据库获取数据失败，使用本地数据:', error);
  }
  
  cachedDishes = dishes;
  return dishes;
};

export const getRandomDish = async (excludedIds: string[] = []): Promise<Dish | null> => {
  const allDishes = await getAllDishes();
  const availableDishes = allDishes.filter(dish => !excludedIds.includes(dish.id));
  if (availableDishes.length === 0) return null;
  return availableDishes[Math.floor(Math.random() * availableDishes.length)];
};

export const filterDishes = async (
  stage: StageType,
  tastes: TasteType[] = []
): Promise<Dish[]> => {
  const allDishes = await getAllDishes();
  return allDishes.filter(dish => {
    const stageMatch = dish.stages.includes(stage);
    const tasteMatch = tastes.length === 0 || tastes.some(t => dish.taste.includes(t));
    return stageMatch && tasteMatch;
  });
};

export const searchDishes = async (query: string): Promise<Dish[]> => {
  const allDishes = await getAllDishes();
  const lowerQuery = query.toLowerCase();
  return allDishes.filter(dish => {
    const nameMatch = dish.name.toLowerCase().includes(lowerQuery);
    const ingredientMatch = dish.ingredients.main.some(
      ing => ing.name.toLowerCase().includes(lowerQuery)
    ) || dish.ingredients.auxiliary.some(
      ing => ing.name.toLowerCase().includes(lowerQuery)
    );
    return nameMatch || ingredientMatch;
  });
};

export const sortDishes = (
  dishList: Dish[],
  sortBy: 'nutrition' | 'popular'
): Dish[] => {
  const sorted = [...dishList];
  if (sortBy === 'popular') {
    return sorted.sort((a, b) => (b.favorites + b.views) - (a.favorites + a.views));
  }
  return sorted.sort((a, b) => b.favorites - a.favorites);
};

export const getDishById = async (id: string): Promise<Dish | undefined> => {
  const allDishes = await getAllDishes();
  return allDishes.find(dish => dish.id === id);
};

export const getTodayRandomCount = (): number => {
  const today = new Date().toDateString();
  const stored = localStorage.getItem('pregnancy_random_count');
  if (!stored) return 0;
  const data = JSON.parse(stored);
  if (data.date !== today) return 0;
  return data.count;
};

export const incrementRandomCount = (): number => {
  const today = new Date().toDateString();
  const stored = localStorage.getItem('pregnancy_random_count');
  let count = 0;
  
  if (stored) {
    const data = JSON.parse(stored);
    if (data.date === today) {
      count = data.count;
    }
  }
  
  count++;
  localStorage.setItem('pregnancy_random_count', JSON.stringify({ date: today, count }));
  return count;
};

export const MAX_RANDOM_PER_DAY = 10;
