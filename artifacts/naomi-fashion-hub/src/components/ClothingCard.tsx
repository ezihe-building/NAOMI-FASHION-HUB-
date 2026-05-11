import React from 'react';
import { Heart, Check } from 'lucide-react';
import { ClothingItem } from '../data/catalog';
import { cn } from '@/lib/utils';
import { useAvatarStore } from '../store/useAvatarStore';

interface ClothingCardProps {
  item: ClothingItem;
  isSelected?: boolean;
  onSelect: (item: ClothingItem) => void;
}

export function ClothingCard({ item, isSelected, onSelect }: ClothingCardProps) {
  const { savedItems, toggleSaved } = useAvatarStore();
  const isSaved = !!savedItems[item.id];

  return (
    <div 
      className={cn(
        "relative rounded-xl overflow-hidden bg-card border border-border cursor-pointer transition-all duration-200",
        isSelected && "glowing-border border-primary"
      )}
      onClick={() => onSelect(item)}
    >
      {/* Brand Overlay */}
      <div className="absolute top-2 left-2 z-10">
        <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">{item.brand}</span>
      </div>

      {/* New Badge */}
      {item.isNew && (
        <div className="absolute top-2 right-2 z-10 bg-primary text-primary-foreground text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-widest">
          NEW
        </div>
      )}

      {/* Checkmark overlay for selected */}
      {isSelected && (
        <div className="absolute inset-0 bg-primary/10 z-10 flex items-center justify-center pointer-events-none">
          <div className="bg-primary text-primary-foreground rounded-full p-1 drop-shadow-md">
            <Check size={20} className="font-bold" />
          </div>
        </div>
      )}

      {/* Thumbnail */}
      <div className="aspect-square bg-muted/30 p-4 flex items-center justify-center relative">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md" style={{ color: item.color }}>
          <path fill="currentColor" d="M30 40 L40 20 L60 20 L70 40 L80 90 L60 90 L60 50 L40 50 L40 90 L20 90 Z" />
          <circle fill={item.color} cx="50" cy="15" r="10" />
        </svg>
      </div>

      {/* Details */}
      <div className="p-3">
        <div className="text-xs font-medium text-foreground line-clamp-1 mb-1">{item.name}</div>
        <div className="flex items-center justify-between">
          <div className="text-sm font-bold text-foreground">₦{item.price.toLocaleString()}</div>
          <button 
            className="p-1 rounded-full hover:bg-muted transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaved(item);
            }}
          >
            <Heart size={16} className={cn(isSaved ? "fill-accent text-accent" : "text-muted-foreground")} />
          </button>
        </div>
      </div>
    </div>
  );
}