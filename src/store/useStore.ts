import { create } from 'zustand';
import type { Dish, StageType, TasteType } from '@/types';

interface AppState {
  favorites: string[];
  history: string[];
  searchQuery: string;
  selectedStage: StageType | null;
  selectedTastes: TasteType[];
  addFavorite: (dishId: string) => void;
  removeFavorite: (dishId: string) => void;
  toggleFavorite: (dishId: string) => void;
  addHistory: (dishId: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedStage: (stage: StageType | null) => void;
  setSelectedTastes: (tastes: TasteType[]) => void;
  isFavorite: (dishId: string) => boolean;
}

const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const useStore = create<AppState>((set, get) => ({
  favorites: loadFromStorage('pregnancy_favorites', []),
  history: loadFromStorage('pregnancy_history', []),
  searchQuery: '',
  selectedStage: null,
  selectedTastes: [],

  addFavorite: (dishId) => {
    const favorites = get().favorites;
    if (!favorites.includes(dishId)) {
      const newFavorites = [...favorites, dishId];
      set({ favorites: newFavorites });
      saveToStorage('pregnancy_favorites', newFavorites);
    }
  },

  removeFavorite: (dishId) => {
    const favorites = get().favorites;
    const newFavorites = favorites.filter(id => id !== dishId);
    set({ favorites: newFavorites });
    saveToStorage('pregnancy_favorites', newFavorites);
  },

  toggleFavorite: (dishId) => {
    if (get().isFavorite(dishId)) {
      get().removeFavorite(dishId);
    } else {
      get().addFavorite(dishId);
    }
  },

  addHistory: (dishId) => {
    const history = get().history;
    const newHistory = [dishId, ...history.filter(id => id !== dishId)].slice(0, 50);
    set({ history: newHistory });
    saveToStorage('pregnancy_history', newHistory);
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setSelectedStage: (stage) => set({ selectedStage: stage }),

  setSelectedTastes: (tastes) => set({ selectedTastes: tastes }),

  isFavorite: (dishId) => get().favorites.includes(dishId),
}));
