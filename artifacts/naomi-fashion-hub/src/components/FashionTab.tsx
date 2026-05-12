import React, { useState, useMemo, useCallback, memo } from 'react';
import { Shirt, Footprints, Tag, Watch, Zap, ShoppingBag, Gem, Waves, Filter, ArrowUpDown, X } from 'lucide-react';
import { MOCK_CATALOG, ClothingItem } from '../data/catalog';
import { useAvatarStore } from '../store/useAvatarStore';
import { ClothingCard } from './ClothingCard';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all',         label: 'All',         icon: null },
  { id: 'tops',        label: 'Tops',        icon: Shirt },
  { id: 'bottoms',     label: 'Bottoms',     icon: Shirt },
  { id: 'outerwear',   label: 'Outerwear',   icon: Shirt },
  { id: 'dresses',     label: 'Dresses',     icon: Shirt },
  { id: 'shoes',       label: 'Shoes',       icon: Footprints },
  { id: 'suits',       label: 'Suits',       icon: Shirt },
  { id: 'sportswear',  label: 'Sport',       icon: Zap },
  { id: 'traditional', label: 'Traditional', icon: Gem },
  { id: 'accessories', label: 'Accessories', icon: Watch },
  { id: 'bags',        label: 'Bags',        icon: ShoppingBag },
  { id: 'hats',        label: 'Hats',        icon: Tag },
  { id: 'swimwear',    label: 'Swimwear',    icon: Waves },
  { id: 'jewelry',     label: 'Jewelry',     icon: Gem },
];

type Gender = 'all' | 'men' | 'women';

const GenderToggle = memo(function GenderToggle({ value, onChange }: { value: Gender; onChange: (g: Gender) => void }) {
  return (
    <div className="px-4 py-2.5 flex gap-2 flex-shrink-0">
      {(['all', 'men', 'women'] as Gender[]).map((g) => (
        <button
          key={g}
          className={cn(
            'flex-1 py-1.5 rounded-full text-[11px] font-bold capitalize tracking-widest transition-colors border',
            value === g
              ? 'bg-foreground text-background border-foreground'
              : 'bg-muted/50 text-muted-foreground border-transparent hover:text-foreground hover:bg-muted'
          )}
          onClick={() => onChange(g)}
        >
          {g}
        </button>
      ))}
    </div>
  );
});

const CategoryBar = memo(function CategoryBar({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  return (
    <div className="flex items-center gap-1 px-4 py-1.5 overflow-x-auto no-scrollbar border-b border-border flex-shrink-0">
      {CATEGORIES.map((cat) => {
        const active = value === cat.id;
        return (
          <button
            key={cat.id}
            className={cn(
              'flex items-center gap-1 whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors border flex-shrink-0',
              active
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'bg-transparent text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/50'
            )}
            onClick={() => onChange(cat.id)}
          >
            {cat.icon && <cat.icon size={11} />}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
});

export const FashionTab = memo(function FashionTab() {
  const [gender, setGender] = useState<Gender>('all');
  const [category, setCategory] = useState<string>('all');
  const { selectedItems, selectItem, deselectItem } = useAvatarStore();

  const filteredCatalog = useMemo(() => {
    return MOCK_CATALOG.filter((item) => {
      if (gender !== 'all' && item.gender !== gender && item.gender !== 'unisex') return false;
      if (category !== 'all' && item.category !== category) return false;
      return true;
    });
  }, [gender, category]);

  const handleSelect = useCallback((item: ClothingItem) => {
    if (selectedItems[item.category]?.id === item.id) deselectItem(item.category);
    else selectItem(item);
  }, [selectedItems, selectItem, deselectItem]);

  const handleDeselect = useCallback(() => {
    if (category !== 'all') deselectItem(category);
    else Object.keys(selectedItems).forEach(deselectItem);
  }, [category, selectedItems, deselectItem]);

  const count = filteredCatalog.length;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <GenderToggle value={gender} onChange={setGender} />
      <CategoryBar value={category} onChange={setCategory} />

      {/* Filter bar */}
      <div className="flex items-center justify-between px-4 py-1 flex-shrink-0">
        <button
          className="text-[10px] font-semibold text-destructive flex items-center gap-1 hover:underline"
          onClick={handleDeselect}
        >
          <X size={10} /> Deselect {category !== 'all' ? category : 'All'}
        </button>
        <div className="flex items-center gap-3">
          <span className="text-[9px] text-muted-foreground">{count} items</span>
          <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground px-2 py-0.5 rounded bg-muted/40">
            <ArrowUpDown size={10} /> Sort
          </button>
          <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground px-2 py-0.5 rounded bg-muted/40">
            <Filter size={10} /> Filter
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 gpu-layer">
        <div className="grid grid-cols-2 gap-3">
          {filteredCatalog.map((item) => (
            <ClothingCard
              key={item.id}
              item={item}
              isSelected={selectedItems[item.category]?.id === item.id}
              onSelect={handleSelect}
            />
          ))}
        </div>
        {count === 0 && (
          <div className="py-10 text-center text-muted-foreground text-sm">
            No items for this filter.
          </div>
        )}
      </div>
    </div>
  );
});
