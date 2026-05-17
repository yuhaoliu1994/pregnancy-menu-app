import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Heart, Clock, ChefHat, Share2, ShoppingCart, BookOpen, Leaf, CheckCircle } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { getDishById } from '@/utils/helpers';
import type { Dish } from '@/types';

export const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [dish, setDish] = useState<Dish | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const isFavorite = useStore(state => state.isFavorite);
  const toggleFavorite = useStore(state => state.toggleFavorite);
  const addHistory = useStore(state => state.addHistory);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const foundDish = getDishById(id || '');
      setDish(foundDish);
      if (foundDish) {
        addHistory(foundDish.id);
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleShare = async () => {
    if (!dish) return;
    
    const shareData = {
      title: dish.name,
      text: `推荐一道适合孕期的美食：${dish.name}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      const url = `${window.location.origin}/detail/${dish.id}`;
      navigator.clipboard.writeText(url);
      alert('链接已复制到剪贴板');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-warm-50">
        <Header title="菜品详情" showBack />
        <main className="max-w-lg mx-auto px-4 py-12">
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500">加载中...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!dish) {
    return (
      <div className="min-h-screen bg-warm-50">
        <Header title="菜品详情" showBack />
        <main className="max-w-lg mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-500 mb-4">未找到该菜品</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-50 pb-20">
      <Header title="菜品详情" showBack />
      <main className="max-w-lg mx-auto">
        <div className="relative aspect-video">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => toggleFavorite(dish.id)}
              className="p-3 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
            >
              <Heart className={`w-6 h-6 transition-colors ${isFavorite(dish.id) ? 'fill-primary-500 text-primary-500' : 'text-gray-400'}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-3 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
            >
              <Share2 className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">{dish.name}</h1>
          
          <div className="flex flex-wrap items-center gap-3 text-gray-600 mb-4">
            <span className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {dish.duration}
            </span>
            <span className="flex items-center gap-2">
              <ChefHat className="w-5 h-5" />
              {dish.difficulty}
            </span>
            {dish.stages.map(stage => (
              <span key={stage} className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm rounded-full">
                {stage}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {dish.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 mb-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <ShoppingCart className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="font-semibold text-gray-800">食材清单</h2>
            </div>
            
            {dish.ingredients.main.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">主料</p>
                <ul className="space-y-2">
                  {dish.ingredients.main.map((ing, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {ing.name} {ing.amount}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {dish.ingredients.auxiliary.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">辅料</p>
                <ul className="space-y-2">
                  {dish.ingredients.auxiliary.map((ing, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {ing.name} {ing.amount}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 mb-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="font-semibold text-gray-800">简单做法</h2>
            </div>
            
            <ol className="space-y-3">
              {dish.steps.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-7 h-7 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <p className="text-gray-600">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Leaf className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="font-semibold text-gray-800">营养成分</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {dish.nutrition.map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-800">{item.name}</span>
                    <span className="text-primary-600 font-semibold">{item.value}</span>
                  </div>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
