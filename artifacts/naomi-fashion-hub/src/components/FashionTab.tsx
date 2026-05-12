import React, { useState, useMemo, useCallback, memo } from 'react';
import { Shirt, Footprints, Tag, Watch, Zap, Filter, ArrowUpDown, X } from 'lucide-react';
import { MOCK_CATALOG, ClothingItem } from '../data/catalog';
import { useAvatarStore } from '../store/useAvatarStore';
import { ClothingCard } from './ClothingCard';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all',        label: 'All',        icon: null },
  { id: 'tops',       label: 'Tops',       icon: Shirt },
  { id: 'bottoms',    label: 'Bottoms',    icon: Shirt },
  { id: 'outerwear',  label: 'Outerwear',  icon: Shirt },
  { id: 'dresses',    label: 'Dresses',    icon: Shirt },
  { id: 'shoes',      label: 'Shoes',      icon: Footprints },
  { id: 'accessories',label: 'Accessories',icon: Watch },
  { id: 'hats',       label: 'Hats',       icon: Tag },
  { id: 'suits',      label: 'Suits',      icon: Shirt },
  { id: 'sportswear', label: 'Sport',      icon: Zap },
];

type Gender = 'all' | 'men' | 'women';

const GenderToggle = memo(function GenderToggle({
  value, onChange,
}: { value: Gender; onChange: (g: Gender) => void }) {
  return (
    <div className="px-4 py-2.5 flex gap-2">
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

const CategoryBar = memo(function CategoryBar({
  value, onChange,
}: { value: string; onChange: (c: string) => void }) {
  return (
    <div className="flex items-center gap-1.5 px-4 py-2 overflow-x-auto no-scrollbar border-b border-border">
      {CATEGORIES.map((cat) => {
        const active = value === cat.id;
        return (
          <button
            key={cat.id}
            className={cn(
              'flex items-center gap-1 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-medium transition-colors border',
              active
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'bg-transparent text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/50'
            )}
            onClick={() => onChange(cat.id)}
          >
            {cat.icon && <cat.icon size={12} />}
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

  return (
    <div className="h-full flex flex-col">
      <GenderToggle value={gender} onChange={setGender} />
      <CategoryBar value={category} onChange={setCategory} />

      {/* Filter bar */}
      <div className="flex items-center justify-between px-4 py-1.5">
        <button
          className="text-[10px] font-semibold text-destructive flex items-center gap-1 hover:underline"
          onClick={handleDeselect}
        >
          <X size={11} /> Deselect {category !== 'all' ? category : 'All'}
        </button>
        <div className="flex gap-2">
          <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/40">
            <ArrowUpDown size={11} /> Sort
          </button>
          <button className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-foreground px-2 py-1 rounded-md bg-muted/40">
            <Filter size={11} /> Filter
          </button>
        </div>
      </div>

      {/* Grid — overflow-y-auto with GPU scroll */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6 gpu-layer">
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
        {filteredCatalog.length === 0 && (
          <div className="py-10 text-center text-muted-foreground text-sm">
            No items for this filter.
          </div>
        )}
      </div>
    </div>
  );
});
