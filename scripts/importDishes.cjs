const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://jkpoljgmfinfnsfckgci.supabase.co';
const supabaseKey = 'sb_publishable_QgAEVf8Q_KOxsHPEMAITng_lX9z5wdL';

const supabase = createClient(supabaseUrl, supabaseKey);

const dishes = [
  {
    id: '1',
    name: '西兰花炒虾仁',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20broccoli%20with%20shrimp%20stir%20fry%20healthy%20home%20cooking&image_size=landscape_4_3',
    stages: ['孕中期', '孕晚期', '月子期'],
    taste: ['清淡', '咸鲜'],
    duration: '10分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '西兰花', amount: '200g' }, { name: '虾仁', amount: '100g' }],
      auxiliary: [{ name: '蒜末', amount: '少许' }, { name: '盐', amount: '适量' }]
    },
    steps: ['西兰花切小朵洗净', '虾仁去虾线', '热锅放油，蒜末爆香', '放入虾仁翻炒至变色', '加入西兰花翻炒', '加盐调味即可'],
    nutrition: [{ name: '蛋白质', value: '25g', description: '补充蛋白质' }, { name: '叶酸', value: '120μg', description: '促进胎儿发育' }, { name: '维生素C', value: '50mg', description: '增强免疫力' }],
    tags: ['清淡', '高蛋白'],
    views: 1234,
    favorites: 345
  },
  {
    id: '2',
    name: '清蒸鲈鱼',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20steamed%20sea%20bass%20fish%20healthy%20cuisine&image_size=landscape_4_3',
    stages: ['孕中期', '孕晚期', '月子期'],
    taste: ['清淡', '咸鲜'],
    duration: '25分钟',
    difficulty: '中等',
    ingredients: {
      main: [{ name: '鲈鱼', amount: '1条约500g' }],
      auxiliary: [{ name: '姜片', amount: '适量' }, { name: '葱', amount: '适量' }, { name: '蒸鱼豉油', amount: '3勺' }, { name: '料酒', amount: '1勺' }]
    },
    steps: ['鲈鱼处理干净，鱼身划几刀', '用料酒和盐腌制15分钟', '盘子底部铺姜片和葱段', '放上鲈鱼，蒸锅加水烧开后放入', '大火蒸8-10分钟', '倒掉盘中水，淋蒸鱼豉油，放葱段，淋热油'],
    nutrition: [{ name: '优质蛋白', value: '45g', description: '促进胎儿发育' }, { name: 'DHA', value: '250mg', description: '有助于胎儿大脑发育' }, { name: '维生素B12', value: '3μg', description: '预防贫血' }],
    tags: ['高蛋白', '补脑'],
    views: 1567,
    favorites: 456
  },
  {
    id: '3',
    name: '番茄鸡蛋汤',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20tomato%20egg%20soup%20healthy%20home%20cooking&image_size=landscape_4_3',
    stages: ['孕早期', '孕中期', '孕晚期', '月子期'],
    taste: ['清淡', '酸甜'],
    duration: '12分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '番茄', amount: '2个' }, { name: '鸡蛋', amount: '2个' }],
      auxiliary: [{ name: '葱花', amount: '少许' }, { name: '盐', amount: '适量' }, { name: '香油', amount: '几滴' }]
    },
    steps: ['番茄洗净切块', '鸡蛋打散备用', '热锅放油，番茄翻炒至出汁', '加水烧开', '慢慢倒入蛋液', '加盐调味，撒葱花，滴香油'],
    nutrition: [{ name: '维生素C', value: '30mg', description: '增强免疫力' }, { name: '蛋白质', value: '15g', description: '补充营养' }, { name: '番茄红素', value: '5mg', description: '抗氧化' }],
    tags: ['清淡', '开胃'],
    views: 2345,
    favorites: 567
  },
  {
    id: '4',
    name: '红枣小米粥',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20red%20date%20millet%20porridge%20healthy%20breakfast&image_size=landscape_4_3',
    stages: ['孕晚期', '月子期'],
    taste: ['清淡', '微甜'],
    duration: '35分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '小米', amount: '60g' }, { name: '红枣', amount: '5颗' }],
      auxiliary: [{ name: '红糖', amount: '适量' }]
    },
    steps: ['小米淘洗干净', '红枣去核切片', '锅中加水烧开，放入小米', '大火煮开后转小火熬煮25分钟', '加入红枣和红糖，再煮10分钟'],
    nutrition: [{ name: '碳水化合物', value: '65g', description: '提供能量' }, { name: '铁', value: '4mg', description: '预防贫血' }, { name: '维生素B', value: '1.2mg', description: '维持新陈代谢' }],
    tags: ['补气血', '养胃'],
    views: 1876,
    favorites: 456
  },
  {
    id: '5',
    name: '清炒菠菜',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20stir%20fried%20spinach%20healthy%20vegetables&image_size=landscape_4_3',
    stages: ['孕早期', '孕中期', '孕晚期'],
    taste: ['清淡', '咸鲜'],
    duration: '6分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '菠菜', amount: '300g' }],
      auxiliary: [{ name: '蒜末', amount: '少许' }, { name: '盐', amount: '适量' }]
    },
    steps: ['菠菜洗净切段', '热锅放油，蒜末爆香', '放入菠菜快速翻炒', '加盐调味即可'],
    nutrition: [{ name: '叶酸', value: '200μg', description: '促进胎儿神经管发育' }, { name: '铁', value: '5mg', description: '预防贫血' }, { name: '维生素C', value: '30mg', description: '增强免疫力' }],
    tags: ['补叶酸', '补铁'],
    views: 987,
    favorites: 234
  },
  {
    id: '6',
    name: '土豆炖排骨',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20potato%20braised%20spare%20ribs%20healthy%20home%20cooking&image_size=landscape_4_3',
    stages: ['孕中期', '孕晚期', '月子期'],
    taste: ['咸鲜', '清淡'],
    duration: '45分钟',
    difficulty: '中等',
    ingredients: {
      main: [{ name: '排骨', amount: '300g' }, { name: '土豆', amount: '200g' }],
      auxiliary: [{ name: '姜片', amount: '适量' }, { name: '盐', amount: '适量' }, { name: '生抽', amount: '2勺' }]
    },
    steps: ['排骨焯水去血沫', '土豆去皮切块', '排骨和姜片放入砂锅，加水大火煮开', '转小火煮30分钟', '加入土豆再煮15分钟', '加生抽和盐调味'],
    nutrition: [{ name: '优质蛋白', value: '28g', description: '补充蛋白质' }, { name: '钙', value: '80mg', description: '促进骨骼发育' }, { name: '碳水化合物', value: '35g', description: '提供能量' }],
    tags: ['高蛋白', '补钙'],
    views: 2123,
    favorites: 534
  },
  {
    id: '7',
    name: '清蒸鸡蛋羹',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20steamed%20egg%20custard%20smooth%20healthy&image_size=landscape_4_3',
    stages: ['孕早期', '孕中期', '孕晚期', '月子期'],
    taste: ['清淡', '咸鲜'],
    duration: '12分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '鸡蛋', amount: '3个' }],
      auxiliary: [{ name: '温水', amount: '300ml' }, { name: '盐', amount: '少许' }, { name: '生抽', amount: '1勺' }, { name: '香油', amount: '几滴' }]
    },
    steps: ['鸡蛋打散，加入温水和少许盐', '过筛去气泡', '盖上保鲜膜，用牙签扎小孔', '蒸锅加水烧开，放入鸡蛋液', '中火蒸8-10分钟', '淋生抽和香油'],
    nutrition: [{ name: '优质蛋白', value: '21g', description: '补充蛋白质' }, { name: '胆碱', value: '150mg', description: '促进胎儿大脑发育' }, { name: '维生素D', value: '2μg', description: '促进钙吸收' }],
    tags: ['高蛋白', '易消化'],
    views: 2345,
    favorites: 678
  },
  {
    id: '8',
    name: '凉拌黄瓜',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20cold%20cucumber%20salad%20healthy%20appetizer&image_size=landscape_4_3',
    stages: ['孕早期', '孕中期', '孕晚期', '月子期'],
    taste: ['清淡', '酸甜'],
    duration: '5分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '黄瓜', amount: '2根' }],
      auxiliary: [{ name: '蒜末', amount: '少许' }, { name: '盐', amount: '适量' }, { name: '醋', amount: '2勺' }, { name: '糖', amount: '1勺' }, { name: '香油', amount: '几滴' }]
    },
    steps: ['黄瓜洗净拍扁切块', '用盐腌5分钟，挤去水分', '加入蒜末、醋、糖、香油', '拌匀即可'],
    nutrition: [{ name: '维生素C', value: '25mg', description: '增强免疫力' }, { name: '膳食纤维', value: '2g', description: '促进消化' }, { name: '钾', value: '150mg', description: '维持电解质平衡' }],
    tags: ['清淡', '开胃'],
    views: 1567,
    favorites: 389
  },
  {
    id: '9',
    name: '桂圆莲子粥',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20longan%20lotus%20seed%20porridge%20healthy%20breakfast&image_size=landscape_4_3',
    stages: ['孕晚期', '月子期'],
    taste: ['清淡', '微甜'],
    duration: '45分钟',
    difficulty: '中等',
    ingredients: {
      main: [{ name: '大米', amount: '60g' }, { name: '桂圆', amount: '5颗' }, { name: '莲子', amount: '15g' }],
      auxiliary: [{ name: '红糖', amount: '适量' }]
    },
    steps: ['莲子提前浸泡30分钟', '大米淘洗干净，桂圆去壳去核', '锅中加水烧开，放入大米、莲子', '大火煮开后转小火熬煮35分钟', '加入桂圆和红糖，再煮10分钟'],
    nutrition: [{ name: '碳水化合物', value: '68g', description: '提供能量' }, { name: '铁', value: '3mg', description: '预防贫血' }, { name: '维生素B', value: '1mg', description: '维持神经健康' }],
    tags: ['补气血', '安神'],
    views: 1234,
    favorites: 298
  },
  {
    id: '10',
    name: '清炒西兰花',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20stir%20fried%20broccoli%20healthy%20vegetables&image_size=landscape_4_3',
    stages: ['孕早期', '孕中期', '孕晚期', '月子期'],
    taste: ['清淡', '咸鲜'],
    duration: '8分钟',
    difficulty: '简单',
    ingredients: {
      main: [{ name: '西兰花', amount: '300g' }],
      auxiliary: [{ name: '蒜末', amount: '少许' }, { name: '盐', amount: '适量' }]
    },
    steps: ['西兰花切小朵洗净', '热锅放油，蒜末爆香', '放入西兰花翻炒至断生', '加盐调味即可'],
    nutrition: [{ name: '维生素C', value: '60mg', description: '增强免疫力' }, { name: '叶酸', value: '100μg', description: '促进胎儿发育' }, { name: '膳食纤维', value: '3g', description: '促进消化' }],
    tags: ['清淡', '补叶酸'],
    views: 876,
    favorites: 198
  }
];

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
  { name: '未煮熟的肉类', reason: '可能含有弓形虫等寄生虫', stages: ['孕早期', '孕中期', '孕晚期', '月子期'] }
];

async function importDishes() {
  console.log('开始导入菜谱数据...');
  for (const dish of dishes) {
    try {
      const { error } = await supabase.from('dishes').insert({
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
        favorites: dish.favorites
      });
      if (error) {
        console.error(`导入 ${dish.name} 失败:`, error.message);
      } else {
        console.log(`导入成功: ${dish.name}`);
      }
    } catch (err) {
      console.error(`导入 ${dish.name} 异常:`, err);
    }
  }
  console.log('菜谱数据导入完成！');
}

async function importForbiddenFoods() {
  console.log('开始导入禁忌食材数据...');
  for (const food of forbiddenFoods) {
    try {
      const { error } = await supabase.from('forbidden_foods').insert({
        name: food.name,
        reason: food.reason,
        stages: food.stages
      });
      if (error) {
        console.error(`导入 ${food.name} 失败:`, error.message);
      } else {
        console.log(`导入成功: ${food.name}`);
      }
    } catch (err) {
      console.error(`导入 ${food.name} 异常:`, err);
    }
  }
  console.log('禁忌食材数据导入完成！');
}

async function main() {
  try {
    await importDishes();
    await importForbiddenFoods();
    process.exit(0);
  } catch (err) {
    console.error('导入失败:', err);
    process.exit(1);
  }
}

main();
