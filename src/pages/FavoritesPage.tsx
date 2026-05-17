import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { DishCard } from '@/components/DishCard';
import { Heart, Trash2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { getDishById } from '@/utils/helpers';
import type { Dish, StageType } from '@/types';

const stages: StageType[] = ['孕早期', '孕中期', '孕晚期', '月子期'];

export const FavoritesPage = () => {
  const favorites = useStore(state => state.favorites);
  const removeFavorite = useStore(state => state.removeFavorite);
  const [selectedStage, setSelectedStage] = useState<StageType | 'all'>('all');
  const [favoriteDishes, setFavoriteDishes] = useState<Dish[]>([]);

  useEffect(() => {
    const dishes = favorites.map(id => getDishById(id)).filter(Boolean) as Dish[];
    setFavoriteDishes(dishes);
  }, [favorites]);

  const filteredDishes = selectedStage === 'all'
    ? favoriteDishes
    : favoriteDishes.filter(dish => dish.stages.includes(selectedStage));

  const handleClearAll = () => {
    if (confirm('确定要清空所有收藏吗？')) {
      favorites.forEach(id => removeFavorite(id));
    }
  };

  return (
    <div className="min-h-screen bg-warm-50">
      <Header title="我的收藏" showBack />
      <main className="max-w-lg mx-auto px-4 py-6">
        {favoriteDishes.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedStage('all')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                  selectedStage === 'all'
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-600 shadow-sm hover:shadow'
                }`}
              >
                全部
              </button>
              {stages.map(stage => (
                <button
                  key={stage}
                  onClick={() => setSelectedStage(stage)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                    selectedStage === stage
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-600 shadow-sm hover:shadow'
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>
            
            <button
              onClick={handleClearAll}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              清空
            </button>
          </div>
        )}

        {favoriteDishes.length > 0 ? (
          filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {filteredDishes.map(dish => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-gray-500">该阶段暂无收藏</p>
            </div>
          )
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-gray-500 mb-4">还没有收藏任何菜谱</p>
            <p className="text-sm text-gray-400">在菜品详情页点击心形图标即可收藏</p>
          </div>
        )}
      </main>
    </div>
  );
};
