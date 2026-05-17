import { supabase } from '@/supabase/client';
import type { Dish, ForbiddenFood, StageType, TasteType } from '@/types';

export const fetchAllDishes = async (): Promise<Dish[]> => {
  const { data, error } = await supabase.from('dishes').select('*');
  if (error) {
    console.error('获取菜谱数据失败:', error);
    return [];
  }
  return data.map(dish => ({
    ...dish,
    ingredients: typeof dish.ingredients === 'string' ? JSON.parse(dish.ingredients) : dish.ingredients,
    nutrition: typeof dish.nutrition === 'string' ? JSON.parse(dish.nutrition) : dish.nutrition,
    image: dish.image_url,
  })) as Dish[];
};

export const fetchDishById = async (id: string): Promise<Dish | null> => {
  const { data, error } = await supabase.from('dishes').select('*').eq('id', id).single();
  if (error) {
    console.error('获取菜谱失败:', error);
    return null;
  }
  return {
    ...data,
    ingredients: typeof data.ingredients === 'string' ? JSON.parse(data.ingredients) : data.ingredients,
    nutrition: typeof data.nutrition === 'string' ? JSON.parse(data.nutrition) : data.nutrition,
    image: data.image_url,
  } as Dish;
};

export const fetchDishesByStage = async (stage: StageType): Promise<Dish[]> => {
  const { data, error } = await supabase.from('dishes').select('*').contains('stages', [stage]);
  if (error) {
    console.error('获取菜谱失败:', error);
    return [];
  }
  return data.map(dish => ({
    ...dish,
    ingredients: typeof dish.ingredients === 'string' ? JSON.parse(dish.ingredients) : dish.ingredients,
    nutrition: typeof dish.nutrition === 'string' ? JSON.parse(dish.nutrition) : dish.nutrition,
    image: dish.image_url,
  })) as Dish[];
};

export const fetchDishesByStageAndTaste = async (stage: StageType, tastes: TasteType[]): Promise<Dish[]> => {
  let query = supabase.from('dishes').select('*').contains('stages', [stage]);
  
  if (tastes.length > 0) {
    query = query.or(tastes.map(t => `taste.cs.{${t}}`).join(','));
  }
  
  const { data, error } = await query;
  
  if (error) {
    console.error('获取菜谱失败:', error);
    return [];
  }
  return data.map(dish => ({
    ...dish,
    ingredients: typeof dish.ingredients === 'string' ? JSON.parse(dish.ingredients) : dish.ingredients,
    nutrition: typeof dish.nutrition === 'string' ? JSON.parse(dish.nutrition) : dish.nutrition,
    image: dish.image_url,
  })) as Dish[];
};

export const searchDishes = async (query: string): Promise<Dish[]> => {
  const { data, error } = await supabase.from('dishes').select('*').ilike('name', `%${query}%`);
  if (error) {
    console.error('搜索菜谱失败:', error);
    return [];
  }
  return data.map(dish => ({
    ...dish,
    ingredients: typeof dish.ingredients === 'string' ? JSON.parse(dish.ingredients) : dish.ingredients,
    nutrition: typeof dish.nutrition === 'string' ? JSON.parse(dish.nutrition) : dish.nutrition,
    image: dish.image_url,
  })) as Dish[];
};

export const fetchAllForbiddenFoods = async (): Promise<ForbiddenFood[]> => {
  const { data, error } = await supabase.from('forbidden_foods').select('*');
  if (error) {
    console.error('获取禁忌食材失败:', error);
    return [];
  }
  return data as ForbiddenFood[];
};

export const searchForbiddenFoods = async (query: string): Promise<ForbiddenFood[]> => {
  const { data, error } = await supabase.from('forbidden_foods').select('*').ilike('name', `%${query}%`);
  if (error) {
    console.error('搜索禁忌食材失败:', error);
    return [];
  }
  return data as ForbiddenFood[];
};

export const incrementViewCount = async (dishId: string): Promise<void> => {
  await supabase.from('dishes').update({ views: supabase.rpc('increment', { value: 1 }) }).eq('id', dishId);
};
