import { useNavigate } from 'react-router-dom';
import { Heart, Clock, ChefHat } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { Dish } from '@/types';

interface DishCardProps {
  dish: Dish;
  showFavorite?: boolean;
}

export const DishCard = ({ dish, showFavorite = true }: DishCardProps) => {
  const navigate = useNavigate();
  const isFavorite = useStore(state => state.isFavorite);
  const toggleFavorite = useStore(state => state.toggleFavorite);

  const handleClick = () => {
    navigate(`/detail/${dish.id}`);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(dish.id);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow group"
    >
      <div className="relative aspect-video">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {showFavorite && (
          <button
            onClick={handleFavorite}
            className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
          >
            <Heart className={`w-5 h-5 transition-colors ${isFavorite(dish.id) ? 'fill-primary-500 text-primary-500' : 'text-gray-400'}`} />
          </button>
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
          {dish.tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">{dish.name}</h3>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {dish.duration}
          </span>
          <span className="flex items-center gap-1">
            <ChefHat className="w-4 h-4" />
            {dish.difficulty}
          </span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {dish.stages.slice(0, 2).map(stage => (
            <span
              key={stage}
              className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-full"
            >
              {stage}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
