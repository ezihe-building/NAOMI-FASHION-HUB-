import { create } from 'zustand';
import { ClothingItem } from '../data/catalog';

interface AvatarState {
  selectedItems: Record<string, ClothingItem>;
  savedItems: Record<string, ClothingItem>;
  itemTints: Record<string, string>;
  activeDisplayCategory: string | null;
  history: Record<string, ClothingItem>[];
  historyIndex: number;

  selectItem: (item: ClothingItem) => void;
  deselectItem: (category: string) => void;
  toggleSaved: (item: ClothingItem) => void;
  setActiveDisplay: (category: string) => void;
  setItemTint: (category: string, color: string) => void;
  clearTint: (category: string) => void;
  undo: () => void;
  redo: () => void;
}

export const useAvatarStore = create<AvatarState>((set, get) => ({
  selectedItems: {},
  savedItems: {},
  itemTints: {},
  activeDisplayCategory: null,
  history: [{}],
  historyIndex: 0,

  selectItem: (item) =>
    set((state) => {
      const newItems = { ...state.selectedItems, [item.category]: item };
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      return {
        selectedItems: newItems,
        activeDisplayCategory: item.category,
        history: [...newHistory, newItems],
        historyIndex: state.historyIndex + 1,
      };
    }),

  deselectItem: (category) =>
    set((state) => {
      const newItems = { ...state.selectedItems };
      delete newItems[category];
      const newTints = { ...state.itemTints };
      delete newTints[category];
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const cats = Object.keys(newItems);
      return {
        selectedItems: newItems,
        itemTints: newTints,
        activeDisplayCategory: cats.length > 0 ? cats[cats.length - 1] : null,
        history: [...newHistory, newItems],
        historyIndex: state.historyIndex + 1,
      };
    }),

  toggleSaved: (item) =>
    set((state) => {
      const newSaved = { ...state.savedItems };
      if (newSaved[item.id]) delete newSaved[item.id];
      else newSaved[item.id] = item;
      return { savedItems: newSaved };
    }),

  setActiveDisplay: (category) => set({ activeDisplayCategory: category }),

  setItemTint: (category, color) =>
    set((state) => ({ itemTints: { ...state.itemTints, [category]: color } })),

  clearTint: (category) =>
    set((state) => {
      const t = { ...state.itemTints };
      delete t[category];
      return { itemTints: t };
    }),

  undo: () =>
    set((state) => {
      if (state.historyIndex > 0) {
        const prev = state.history[state.historyIndex - 1];
        const cats = Object.keys(prev);
        return {
          historyIndex: state.historyIndex - 1,
          selectedItems: prev,
          activeDisplayCategory: cats.length > 0 ? cats[cats.length - 1] : null,
        };
      }
      return state;
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const next = state.history[state.historyIndex + 1];
        const cats = Object.keys(next);
        return {
          historyIndex: state.historyIndex + 1,
          selectedItems: next,
          activeDisplayCategory: cats.length > 0 ? cats[cats.length - 1] : null,
        };
      }
      return state;
    }),
}));
