import { useNavigate } from 'react-router-dom';
import { SearchBar } from '@/components/SearchBar';
import { Header } from '@/components/Header';
import { Dices, SlidersHorizontal, AlertTriangle, Heart, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export const HomePage = () => {
  const navigate = useNavigate();
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="min-h-screen bg-warm-50">
      <Header />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="mb-6">
          <SearchBar />
        </div>
        
        <div className="grid grid-cols-1 gap-4 mb-8">
          <button
            onClick={() => navigate('/random')}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-400 to-primary-500 p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">一键随机</h2>
                <p className="text-primary-100 text-sm">快速获取适配菜谱</p>
              </div>
              <div className="p-4 bg-white/20 rounded-xl group-hover:rotate-12 transition-transform">
                <Dices className="w-8 h-8" />
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/filter')}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary-400 to-secondary-500 p-6 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">精准筛选</h2>
                <p className="text-secondary-100 text-sm">按阶段、口味定制</p>
              </div>
              <div className="p-4 bg-white/20 rounded-xl group-hover:rotate-12 transition-transform">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
            </div>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => setShowMore(!showMore)}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-700">辅助功能</span>
            {showMore ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          {showMore && (
            <div className="px-4 pb-4 space-y-2">
              <button
                onClick={() => navigate('/forbidden')}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-800">禁忌食材查询</p>
                  <p className="text-sm text-gray-500">了解孕期需避免的食材</p>
                </div>
              </button>

              <button
                onClick={() => navigate('/favorites')}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Heart className="w-5 h-5 text-pink-500" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-800">我的收藏</p>
                  <p className="text-sm text-gray-500">查看收藏的菜谱</p>
                </div>
              </button>

              <button
                onClick={() => {
                  alert('关于我们：\n\n专为孕妇、产妇打造的安全、便捷、个性化营养菜谱应用。\n\n核心价值：\n• 安全保障：全库菜谱严格排除孕妇禁忌食材\n• 便捷高效：一键随机推荐，快速解决选择困难\n• 精准适配：按孕期/月子期阶段、口味偏好筛选\n• 营养透明：每道菜品标注关键营养成分');
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Info className="w-5 h-5 text-blue-500" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-800">关于我们</p>
                  <p className="text-sm text-gray-500">了解产品理念</p>
                </div>
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>共收录 70+ 道安全菜谱</p>
          <p className="mt-1">专为孕期和月子期设计</p>
        </div>
      </main>
    </div>
  );
};
