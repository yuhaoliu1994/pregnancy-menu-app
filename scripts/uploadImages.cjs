const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabaseUrl = 'https://jkpoljgmfinfnsfckgci.supabase.co';
const supabaseKey = 'sb_publishable_QgAEVf8Q_KOxsHPEMAITng_lX9z5wdL';

const supabase = createClient(supabaseUrl, supabaseKey);

const dishes = [
  { id: '1', name: '西兰花炒虾仁' },
  { id: '2', name: '清蒸鲈鱼' },
  { id: '3', name: '番茄鸡蛋汤' },
  { id: '4', name: '红枣小米粥' },
  { id: '5', name: '清炒菠菜' },
  { id: '6', name: '土豆炖排骨' },
  { id: '7', name: '清蒸鸡蛋羹' },
  { id: '8', name: '凉拌黄瓜' },
  { id: '9', name: '桂圆莲子粥' },
  { id: '10', name: '清炒西兰花' },
];

async function uploadImages() {
  console.log('开始上传菜品图片...');
  
  for (const dish of dishes) {
    try {
      const imageUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`Chinese ${dish.name} healthy home cooking food`)}&image_size=landscape_4_3`;
      
      const response = await fetch(imageUrl);
      if (!response.ok) {
        console.error(`获取 ${dish.name} 图片失败`);
        continue;
      }
      
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const fileExt = 'png';
      const fileName = `${dish.id}.${fileExt}`;
      
      const { data, error } = await supabase.storage
        .from('dishes')
        .upload(fileName, buffer, {
          contentType: `image/${fileExt}`,
          upsert: true
        });
      
      if (error) {
        console.error(`上传 ${dish.name} 失败:`, error.message);
      } else {
        const { data: publicUrl } = supabase.storage.from('dishes').getPublicUrl(fileName);
        
        const { error: updateError } = await supabase
          .from('dishes')
          .update({ image_url: publicUrl.publicUrl })
          .eq('id', dish.id);
        
        if (updateError) {
          console.error(`更新 ${dish.name} 图片URL失败:`, updateError.message);
        } else {
          console.log(`上传成功: ${dish.name} -> ${publicUrl.publicUrl}`);
        }
      }
    } catch (err) {
      console.error(`处理 ${dish.name} 异常:`, err);
    }
  }
  
  console.log('图片上传完成！');
}

uploadImages();
