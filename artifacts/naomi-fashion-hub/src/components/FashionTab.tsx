import React, { useState, useMemo } from 'react';
import { Shirt, Footprints, Tag, Watch, Zap, Filter, ArrowUpDown, X } from 'lucide-react';
import { MOCK_CATALOG, ClothingItem } from '../data/catalog';
import { useAvatarStore } from '../store/useAvatarStore';
import { ClothingCard } from './ClothingCard';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all', label: 'All', icon: null },
  { id: 'tops', label: 'Tops', icon: Shirt },
  { id: 'bottoms', label: 'Bottoms', icon: Shirt },
  { id: 'outerwear', label: 'Outerwear', icon: Shirt },
  { id: 'dresses', label: 'Dresses', icon: Shirt },
  { id: 'shoes', label: 'Shoes', icon: Footprints },
  { id: 'accessories', label: 'Accessories', icon: Watch },
  { id: 'hats', label: 'Hats', icon: Tag },
];

export function FashionTab() {
  const [gender, setGender] = useState<'all' | 'men' | 'women'>('all');
  const [category, setCategory] = useState<string>('all');
  
  const { selectedItems, selectItem, deselectItem } = useAvatarStore();

  const filteredCatalog = useMemo(() => {
    return MOCK_CATALOG.filter(item => {
      if (gender !== 'all' && item.gender !== gender && item.gender !== 'unisex') return false;
      if (category !== 'all' && item.category !== category) return false;
      return true;
    });
  }, [gender, category]);

  return (
    <div className="h-full flex flex-col">
      {/* Gender Toggle */}
      <div className="px-4 py-3 flex gap-2">
        {['all', 'men', 'women'].map((g) => (
          <button
            key={g}
            className={cn(
              "flex-1 py-1.5 rounded-full text-sm font-medium capitalize transition-colors border",
              gender === g 
                ? "bg-foreground text-background border-foreground" 
                : "bg-muted text-muted-foreground border-border hover:bg-card hover:text-foreground"
            )}
            onClick={() => setGender(g as any)}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Sub-categories */}
      <div className="flex items-center gap-2 px-4 py-2 overflow-x-auto no-scrollbar border-b border-border">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={cn(
              "flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full text-sm transition-colors border",
              category === cat.id
                ? "bg-primary/20 text-primary border-primary"
                : "bg-transparent text-muted-foreground border-transparent hover:text-foreground hover:bg-muted"
            )}
            onClick={() => setCategory(cat.id)}
          >
            {cat.icon && <cat.icon size={14} />}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between px-4 py-2">
        <button 
          className="text-xs font-medium text-destructive flex items-center gap-1 hover:underline"
          onClick={() => {
            if (category !== 'all') {
              deselectItem(category);
            }
          }}
        >
          <X size={12} /> Deselect {category !== 'all' ? category : 'All'}
        </button>
        <div className="flex gap-2">
          <button className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded bg-muted/50">
            <ArrowUpDown size={12} /> Sort
          </button>
          <button className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded bg-muted/50">
            <Filter size={12} /> Filter
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24">
        <div className="grid grid-cols-2 gap-3">
          {filteredCatalog.map(item => (
            <ClothingCard
              key={item.id}
              item={item}
              isSelected={selectedItems[item.category]?.id === item.id}
              onSelect={selectItem}
            />
          ))}
        </div>
        {filteredCatalog.length === 0 && (
          <div className="py-10 text-center text-muted-foreground text-sm">
            No items found for the selected filters.
          </div>
        )}
      </div>
    </div>
  );
}