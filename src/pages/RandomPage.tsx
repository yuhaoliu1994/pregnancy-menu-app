import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Heart, RefreshCw, Clock, ChefHat, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';
import { getRandomDish, getTodayRandomCount, incrementRandomCount, MAX_RANDOM_PER_DAY } from '@/utils/helpers';
import type { Dish } from '@/types';

export const RandomPage = () => {
  const [dish, setDish] = useState<Dish | null>(null);
  const [loading, setLoading] = useState(true);
  const [randomCount, setRandomCount] = useState(getTodayRandomCount());
  const navigate = useNavigate();
  const isFavorite = useStore(state => state.isFavorite);
  const toggleFavorite = useStore(state => state.toggleFavorite);
  const addHistory = useStore(state => state.addHistory);

  const fetchRandomDish = async () => {
    if (randomCount >= MAX_RANDOM_PER_DAY) return;
    
    setLoading(true);
    try {
      const newDish = await getRandomDish();
      if (newDish) {
        setDish(newDish);
        const count = incrementRandomCount();
        setRandomCount(count);
        addHistory(newDish.id);
      }
    } catch (error) {
      console.error('获取随机菜谱失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomDish();
  }, []);

  const handleFavorite = () => {
    if (dish) {
      toggleFavorite(dish.id);
    }
  };

  const handleViewDetail = () => {
    if (dish) {
      navigate(`/detail/${dish.id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-warm-50">
        <Header title="随机推荐" showBack />
        <main className="max-w-lg mx-auto px-4 py-12">
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500">正在为您推荐菜谱...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!dish) {
    return (
      <div className="min-h-screen bg-warm-50">
        <Header title="随机推荐" showBack />
        <main className="max-w-lg mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-500 mb-4">今日随机推荐次数已用完</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
            >
              返回首页
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-50">
      <Header title="随机推荐" showBack />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="relative aspect-video">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={handleFavorite}
              className="absolute top-4 right-4 p-3 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
            >
              <Heart className={`w-6 h-6 transition-colors ${dish && isFavorite(dish.id) ? 'fill-primary-500 text-primary-500' : 'text-gray-400'}`} />
            </button>
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {dish.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary-500/90 text-white text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{dish.name}</h2>
            
            <div className="flex items-center gap-4 text-gray-500 mb-4">
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {dish.duration}
              </span>
              <span className="flex items-center gap-2">
                <ChefHat className="w-5 h-5" />
                {dish.difficulty}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {dish.stages.map(stage => (
                <span
                  key={stage}
                  className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full"
                >
                  {stage}
                </span>
              ))}
            </div>

            <button
              onClick={handleViewDetail}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-400 to-primary-500 text-white rounded-xl hover:from-primary-500 hover:to-primary-600 transition-all"
            >
              <span>查看详情</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">今日已随机 <strong className="text-primary-500">{randomCount}</strong> / {MAX_RANDOM_PER_DAY} 次</span>
          </div>
          
          <button
            onClick={fetchRandomDish}
            disabled={randomCount >= MAX_RANDOM_PER_DAY}
            className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl transition-all ${
              randomCount >= MAX_RANDOM_PER_DAY
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-secondary-400 to-secondary-500 text-white hover:from-secondary-500 hover:to-secondary-600'
            }`}
          >
            <RefreshCw className={`w-5 h-5 ${randomCount < MAX_RANDOM_PER_DAY ? 'animate-spin-once' : ''}`} />
            <span>{randomCount >= MAX_RANDOM_PER_DAY ? '今日次数已用完' : '重新随机'}</span>
          </button>
        </div>
      </main>
    </div>
  );
};
