import { supabase } from '../src/supabase/client';
import { dishes } from '../src/data/dishes';

const importDishes = async () => {
  console.log('开始导入菜谱数据...');
  
  for (const dish of dishes) {
    try {
      const { error } = await supabase
        .from('dishes')
        .insert({
          id: dish.id,
          name: dish.name,
          image_url: dish.image,
          stages: dish.stages,
          taste: dish.taste,
          duration: dish.duration,
          difficulty: dish.difficulty,
          ingredients: JSON.stringify(dish.ingredients),
          steps: dish.steps,
          nutrition: JSON.stringify(dish.nutrition),
          tags: dish.tags,
          views: dish.views,
          favorites: dish.favorites,
        });

      if (error) {
        console.error(`导入 ${dish.name} 失败:`, error.message);
      } else {
        console.log(`导入成功: ${dish.name}`);
      }
    } catch (error) {
      console.error(`导入 ${dish.name} 异常:`, error);
    }
  }

  console.log('菜谱数据导入完成！');
};

const importForbiddenFoods = async () => {
  console.log('开始导入禁忌食材数据...');
  
  const forbiddenFoods = [
    { name: '生鱼片', reason: '可能含有寄生虫，容易引起食物中毒', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '生蚝', reason: '可能含有诺如病毒和沙门氏菌', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '螃蟹', reason: '性寒，容易引起腹泻或过敏', stages: ['孕早期', '孕中期', '孕晚期'] },
    { name: '甲鱼', reason: '性寒，容易导致流产', stages: ['孕早期', '孕中期'] },
    { name: '薏米', reason: '有滑胎作用，可能导致流产', stages: ['孕早期'] },
    { name: '山楂', reason: '有活血化瘀作用，可能导致宫缩', stages: ['孕早期', '孕中期'] },
    { name: '桂圆', reason: '性温，过量食用容易上火', stages: ['孕早期'] },
    { name: '荔枝', reason: '性温，过量食用容易上火', stages: ['孕早期'] },
    { name: '浓茶', reason: '含有咖啡因，影响铁吸收', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '咖啡', reason: '咖啡因可能导致胎儿发育不良', stages: ['孕早期', '孕中期', '孕晚期'] },
    { name: '酒精', reason: '导致胎儿畸形和智力低下', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '香烟', reason: '导致胎儿发育迟缓、早产', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '辛辣食物', reason: '刺激肠胃，容易引起不适', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '油炸食品', reason: '高脂肪高热量，影响消化', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '生冷食物', reason: '容易引起肠胃感染', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '罐头食品', reason: '含有添加剂和防腐剂', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '过期食品', reason: '可能滋生细菌，引起食物中毒', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '发芽土豆', reason: '含有龙葵素，有毒', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '未煮熟的鸡蛋', reason: '可能含有沙门氏菌', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
    { name: '未煮熟的肉类', reason: '可能含有弓形虫等寄生虫', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] },
  ];

  for (const food of forbiddenFoods) {
    try {
      const { error } = await supabase
        .from('forbidden_foods')
        .insert({
          name: food.name,
          reason: food.reason,
          stages: food.stages,
        });

      if (error) {
        console.error(`导入 ${food.name} 失败:`, error.message);
      } else {
        console.log(`导入成功: ${food.name}`);
      }
    } catch (error) {
      console.error(`导入 ${food.name} 异常:`, error);
    }
  }

  console.log('禁忌食材数据导入完成！');
};

const main = async () => {
  try {
    await importDishes();
    await importForbiddenFoods();
    process.exit(0);
  } catch (error) {
    console.error('导入失败:', error);
    process.exit(1);
  }
};

main();
