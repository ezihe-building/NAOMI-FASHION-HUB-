import React from 'react';
import { useAvatarStore } from '../store/useAvatarStore';
import { ClothingCard } from './ClothingCard';

export function ClosetTab() {
  const { savedItems, selectedItems, selectItem } = useAvatarStore();
  const savedItemsList = Object.values(savedItems);

  return (
    <div className="h-full flex flex-col p-4">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground">Saved Items</h3>
        <p className="text-sm text-muted-foreground">Items you've favorited to try on later.</p>
      </div>

      {savedItemsList.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
          No items saved yet. Click the heart icon on items to save them!
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 pb-24 overflow-y-auto no-scrollbar">
          {savedItemsList.map((item) => (
            <ClothingCard 
              key={item.id} 
              item={item} 
              isSelected={selectedItems[item.category]?.id === item.id}
              onSelect={selectItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}