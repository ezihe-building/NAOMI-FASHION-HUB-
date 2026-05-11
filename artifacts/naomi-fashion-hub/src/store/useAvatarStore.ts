import { create } from 'zustand';
import { ClothingItem } from '../data/catalog';

interface AvatarState {
  selectedItems: Record<string, ClothingItem>; // category -> item
  savedItems: Record<string, ClothingItem>; // id -> item
  skinTone: string;
  setSkinTone: (color: string) => void;
  selectItem: (item: ClothingItem) => void;
  deselectItem: (category: string) => void;
  toggleSaved: (item: ClothingItem) => void;
  history: Record<string, ClothingItem>[];
  historyIndex: number;
  undo: () => void;
  redo: () => void;
}

export const useAvatarStore = create<AvatarState>((set, get) => ({
  selectedItems: {},
  savedItems: {},
  skinTone: '#d2b48c',
  history: [{}],
  historyIndex: 0,
  
  setSkinTone: (color) => set({ skinTone: color }),
  
  selectItem: (item) => set((state) => {
    const newItems = { ...state.selectedItems, [item.category]: item };
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    return {
      selectedItems: newItems,
      history: [...newHistory, newItems],
      historyIndex: state.historyIndex + 1,
    };
  }),
  
  deselectItem: (category) => set((state) => {
    const newItems = { ...state.selectedItems };
    delete newItems[category];
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    return {
      selectedItems: newItems,
      history: [...newHistory, newItems],
      historyIndex: state.historyIndex + 1,
    };
  }),

  toggleSaved: (item) => set((state) => {
    const newSaved = { ...state.savedItems };
    if (newSaved[item.id]) {
      delete newSaved[item.id];
    } else {
      newSaved[item.id] = item;
    }
    return { savedItems: newSaved };
  }),

  undo: () => set((state) => {
    if (state.historyIndex > 0) {
      return {
        historyIndex: state.historyIndex - 1,
        selectedItems: state.history[state.historyIndex - 1],
      };
    }
    return state;
  }),

  redo: () => set((state) => {
    if (state.historyIndex < state.history.length - 1) {
      return {
        historyIndex: state.historyIndex + 1,
        selectedItems: state.history[state.historyIndex + 1],
      };
    }
    return state;
  })
}));