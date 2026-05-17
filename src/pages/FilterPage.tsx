import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Check, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { StageType, TasteType } from '@/types';

const stages: { value: StageType; label: string; hint: string }[] = [
  { value: '孕早期', label: '孕早期 (1-3个月)', hint: '重点补充叶酸，缓解孕吐' },
  { value: '孕中期', label: '孕中期 (4-6个月)', hint: '加强营养，促进胎儿发育' },
  { value: '孕晚期', label: '孕晚期 (7-10个月)', hint: '补充铁和蛋白质，为分娩做准备' },
  { value: '月子期', label: '月子期 (产后1-42天)', hint: '补充气血，促进身体恢复' },
];

const tastes: TasteType[] = ['清淡', '微辣', '酸甜', '咸鲜', '不辣', '少油少盐'];

export const FilterPage = () => {
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState<StageType | null>(null);
  const [selectedTastes, setSelectedTastes] = useState<TasteType[]>([]);
  const setStage = useStore(state => state.setSelectedStage);
  const setTastes = useStore(state => state.setSelectedTastes);

  const toggleTaste = (taste: TasteType) => {
    setSelectedTastes(prev =>
      prev.includes(taste) ? prev.filter(t => t !== taste) : [...prev, taste]
    );
  };

  const handleSubmit = () => {
    if (!selectedStage) {
      alert('请选择适配阶段');
      return;
    }
    setStage(selectedStage);
    setTastes(selectedTastes);
    navigate('/results');
  };

  return (
    <div className="min-h-screen bg-warm-50">
      <Header title="精准筛选" showBack />
      <main className="max-w-lg mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">第一步：选择阶段</h2>
          <div className="space-y-3">
            {stages.map(stage => (
              <button
                key={stage.value}
                onClick={() => setSelectedStage(stage.value)}
                className={`w-full p-4 rounded-xl text-left transition-all ${
                  selectedStage === stage.value
                    ? 'bg-primary-100 border-2 border-primary-400'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{stage.label}</p>
                    <p className="text-sm text-gray-500 mt-1">{stage.hint}</p>
                  </div>
                  {selectedStage === stage.value && (
                    <div className="p-2 bg-primary-500 rounded-full">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">第二步：选择口味偏好（可选）</h2>
          <p className="text-sm text-gray-500 mb-4">可多选，默认不限</p>
          <div className="flex flex-wrap gap-2">
            {tastes.map(taste => (
              <button
                key={taste}
                onClick={() => toggleTaste(taste)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  selectedTastes.includes(taste)
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {selectedTastes.includes(taste) && <Check className="w-4 h-4 inline mr-1" />}
                {taste}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-400 to-primary-500 text-white rounded-xl hover:from-primary-500 hover:to-primary-600 transition-all shadow-lg"
        >
          <span className="text-lg font-semibold">生成菜谱</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </main>
    </div>
  );
};
