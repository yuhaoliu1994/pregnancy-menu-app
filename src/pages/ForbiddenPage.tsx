import { useState } from 'react';
import { Header } from '@/components/Header';
import { Search, AlertTriangle, AlertCircle } from 'lucide-react';
import { forbiddenFoods } from '@/data/forbidden';
import type { ForbiddenFood } from '@/types';

export const ForbiddenPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFoods = forbiddenFoods.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-warm-50">
      <Header title="禁忌食材查询" showBack />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="relative mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索禁忌食材..."
            className="w-full px-4 py-3 pl-12 rounded-xl bg-white shadow-sm border border-gray-100 focus:border-red-300 focus:ring-2 focus:ring-red-100 outline-none transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>

        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-gray-800">饮食安全提醒</p>
              <p className="text-sm text-gray-600 mt-1">以下食材在孕期或月子期应避免或谨慎食用，请务必注意饮食安全。</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {filteredFoods.length > 0 ? (
            filteredFoods.map(food => (
              <div
                key={food.id}
                className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg flex-shrink-0 ${
                    food.risk === '高风险' ? 'bg-red-100' : 'bg-orange-100'
                  }`}>
                    {food.risk === '高风险' ? (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-800">{food.name}</span>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        food.risk === '高风险'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {food.risk}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{food.reason}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">未找到相关禁忌食材</p>
            </div>
          )}
        </div>

        <div className="mt-6 bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-medium text-gray-800 mb-3">风险等级说明</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-sm text-gray-600">
                <strong>高风险</strong>：明确对孕妇/胎儿有危害，应完全避免食用
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              <span className="text-sm text-gray-600">
                <strong>中风险</strong>：适量食用可能无害，但需谨慎
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
