import React, { useState } from 'react';
import { Heart, CheckCircle2 } from 'lucide-react';
import { ClothingItem } from '../data/catalog';
import { cn } from '@/lib/utils';
import { useAvatarStore } from '../store/useAvatarStore';

interface ClothingCardProps {
  item: ClothingItem;
  isSelected?: boolean;
  onSelect: (item: ClothingItem) => void;
}

function CategoryIcon({ color, category }: { color: string; category: string }) {
  const icons: Record<string, string> = {
    tops: 'M 20,40 L 30,15 L 40,20 L 50,15 L 60,40 L 75,85 L 55,85 L 55,55 L 45,55 L 45,85 L 25,85 Z',
    bottoms: 'M 25,15 L 75,15 L 70,55 L 60,85 L 50,65 L 40,85 L 30,55 Z',
    outerwear: 'M 15,40 L 30,15 L 42,22 L 50,18 L 58,22 L 70,15 L 85,40 L 72,48 L 72,88 L 28,88 L 28,48 Z',
    shoes: 'M 10,70 L 10,55 C 10,40 20,30 35,30 L 65,30 C 80,30 88,38 88,52 L 88,70 C 88,78 82,82 75,82 L 25,82 C 15,82 10,78 10,70 Z',
    dresses: 'M 30,15 L 40,20 L 50,17 L 60,20 L 70,15 L 78,40 L 65,45 L 72,88 L 28,88 L 35,45 L 22,40 Z',
    accessories: 'M 50,10 C 28,10 10,28 10,50 C 10,72 28,90 50,90 C 72,90 90,72 90,50 C 90,28 72,10 50,10 Z M 50,25 C 63,25 74,35 74,48 C 74,63 63,72 50,72 C 37,72 26,63 26,48 C 26,35 37,25 50,25 Z',
    hats: 'M 50,10 C 35,10 22,20 20,34 L 15,60 L 85,60 L 80,34 C 78,20 65,10 50,10 Z M 10,62 L 90,62 L 90,72 L 10,72 Z',
    suits: 'M 20,15 L 35,30 L 50,22 L 65,30 L 80,15 L 82,88 L 58,88 L 55,55 L 45,55 L 42,88 L 18,88 Z',
    sportswear: 'M 50,12 C 38,12 28,20 25,32 L 15,85 L 38,85 L 42,55 L 58,55 L 62,85 L 85,85 L 75,32 C 72,20 62,12 50,12 Z',
  };

  const path = icons[category] || icons.tops;
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d={path} fill={color} opacity="0.85" />
    </svg>
  );
}

export function ClothingCard({ item, isSelected, onSelect }: ClothingCardProps) {
  const { savedItems, toggleSaved } = useAvatarStore();
  const isSaved = !!savedItems[item.id];
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-testid={`card-product-${item.id}`}
      className={cn(
        'relative rounded-2xl overflow-hidden bg-card cursor-pointer transition-all duration-200 group',
        'border',
        isSelected
          ? 'border-primary shadow-[0_0_18px_rgba(0,255,255,0.35)]'
          : 'border-border hover:border-white/20'
      )}
      onClick={() => onSelect(item)}
    >
      {/* Image area */}
      <div className="relative aspect-square overflow-hidden bg-zinc-900">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full p-5 flex items-center justify-center">
            <CategoryIcon color={item.color} category={item.category} />
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Brand label */}
        <div className="absolute top-2 left-2">
          <span className="text-[9px] font-bold tracking-[0.15em] text-white/70 uppercase bg-black/40 backdrop-blur-sm px-1.5 py-0.5 rounded">
            {item.brand}
          </span>
        </div>

        {/* NEW badge */}
        {item.isNew && (
          <div className="absolute top-2 right-2">
            <span className="text-[8px] font-black tracking-widest text-black bg-primary px-1.5 py-0.5 rounded uppercase">
              NEW
            </span>
          </div>
        )}

        {/* Selected checkmark */}
        {isSelected && (
          <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="text-primary drop-shadow-lg" size={36} strokeWidth={2} />
          </div>
        )}

        {/* Price bottom-left */}
        <div className="absolute bottom-2 left-2">
          <span className="text-sm font-black text-white">
            ₦{item.price.toLocaleString()}
          </span>
        </div>

        {/* Heart bottom-right */}
        <button
          data-testid={`button-save-${item.id}`}
          className="absolute bottom-2 right-2 p-1 rounded-full transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            toggleSaved(item);
          }}
        >
          <Heart
            size={18}
            className={cn(
              'transition-colors',
              isSaved ? 'fill-rose-500 text-rose-500' : 'text-white/60 hover:text-white'
            )}
          />
        </button>
      </div>

      {/* Name */}
      <div className="px-3 py-2">
        <p className="text-xs font-medium text-foreground/80 line-clamp-1 leading-snug">
          {item.name}
        </p>
      </div>
    </div>
  );
}
