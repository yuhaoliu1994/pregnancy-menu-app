import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { DishCard } from '@/components/DishCard';
import { ArrowLeft, TrendingUp, Leaf } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { filterDishes, searchDishes, sortDishes } from '@/utils/helpers';
import type { Dish, SortType } from '@/types';

export const ResultsPage = () => {
  const navigate = useNavigate();
  const selectedStage = useStore(state => state.selectedStage);
  const selectedTastes = useStore(state => state.selectedTastes);
  const searchQuery = useStore(state => state.searchQuery);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [sortBy, setSortBy] = useState<SortType>('popular');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      let result: Dish[] = [];
      
      if (searchQuery) {
        result = searchDishes(searchQuery);
      } else if (selectedStage) {
        result = filterDishes(selectedStage, selectedTastes);
      }
      
      setDishes(result);
      setLoading(false);
    }, 500);
  }, [selectedStage, selectedTastes, searchQuery]);

  const handleBack = () => {
    if (searchQuery) {
      navigate('/');
    } else {
      navigate('/filter');
    }
  };

  const sortedDishes = sortDishes(dishes, sortBy);

  return (
    <div className="min-h-screen bg-warm-50">
      <Header title="菜谱结果" showBack />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>重新筛选</span>
            </button>
            
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setSortBy('popular')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition-all ${
                  sortBy === 'popular'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                人气优先
              </button>
              <button
                onClick={() => setSortBy('nutrition')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition-all ${
                  sortBy === 'nutrition'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <Leaf className="w-4 h-4" />
                营养优先
              </button>
            </div>
          </div>
          
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
              {searchQuery && (
                <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full">
                  搜索: {searchQuery}
                </span>
              )}
              {selectedStage && (
                <span className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full">
                  {selectedStage}
                </span>
              )}
              {selectedTastes.map(taste => (
                <span key={taste} className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                  {taste}
                </span>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500">加载中...</p>
          </div>
        ) : dishes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {sortedDishes.map(dish => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
                <path d="M16.5 7.5 15 9"/>
                <path d="M9 15l1.5-1.5"/>
              </svg>
            </div>
            <p className="text-gray-500 mb-4">未找到相关菜品</p>
            <button
              onClick={() => navigate('/random')}
              className="px-6 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
            >
              试试随机推荐
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
