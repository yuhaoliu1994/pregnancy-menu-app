import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useStore } from '@/store/useStore';

export const SearchBar = () => {
  const [value, setValue] = useState('');
  const navigate = useNavigate();
  const setSearchQuery = useStore(state => state.setSearchQuery);

  const handleSearch = () => {
    if (value.trim()) {
      setSearchQuery(value.trim());
      navigate('/results');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="搜索菜品名称或食材..."
        className="w-full px-4 py-3 pl-12 rounded-xl bg-white shadow-sm border border-gray-100 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
      />
      <button
        onClick={handleSearch}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-primary-500 transition-colors"
      >
        <Search className="w-5 h-5" />
      </button>
    </div>
  );
};
