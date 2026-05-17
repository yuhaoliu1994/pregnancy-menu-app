import { useNavigate } from 'react-router-dom';
import { Home, Heart, AlertTriangle, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
}

export const Header = ({ title = '孕产营养菜谱', showBack = false }: HeaderProps) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <header className="bg-gradient-to-r from-primary-100 to-secondary-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-lg mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {showBack && (
            <button
              onClick={handleBack}
              className="p-2 rounded-lg hover:bg-white/50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
          )}
          <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-white/50 transition-colors"
            >
              {menuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg py-2 min-w-[160px]">
                <button
                  onClick={() => { navigate('/'); setMenuOpen(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                >
                  <Home className="w-4 h-4 text-gray-600" />
                  <span className="text-gray-700">首页</span>
                </button>
                <button
                  onClick={() => { navigate('/favorites'); setMenuOpen(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 text-gray-600" />
                  <span className="text-gray-700">我的收藏</span>
                </button>
                <button
                  onClick={() => { navigate('/forbidden'); setMenuOpen(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4 text-gray-600" />
                  <span className="text-gray-700">禁忌食材</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
