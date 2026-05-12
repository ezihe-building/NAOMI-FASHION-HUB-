import React, { useState, useCallback, memo } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useAvatarStore } from '../store/useAvatarStore';
import { cn } from '@/lib/utils';

const TINT_COLORS = [
  { hex: null, label: 'Original' },
  { hex: '#ef4444', label: 'Red' },
  { hex: '#f97316', label: 'Orange' },
  { hex: '#eab308', label: 'Yellow' },
  { hex: '#22c55e', label: 'Green' },
  { hex: '#06b6d4', label: 'Cyan' },
  { hex: '#8b5cf6', label: 'Purple' },
  { hex: '#ec4899', label: 'Pink' },
  { hex: '#ffffff', label: 'White' },
  { hex: '#1c1917', label: 'Black' },
  { hex: '#d2b48c', label: 'Tan' },
  { hex: '#1e3a5f', label: 'Navy' },
];

const EmptyState = memo(() => (
  <div className="absolute inset-0 flex flex-col items-center justify-center gpu-layer">
    <div className="relative">
      <div
        className="w-24 h-24 rounded-full opacity-20"
        style={{
          background: 'conic-gradient(from 0deg, #00ffff, #ff00ff, #00ffff)',
          animation: 'spin 8s linear infinite',
        }}
      />
      <div className="absolute inset-3 rounded-full bg-[#111]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M8,32 L8,12 L16,8 L20,10 L24,8 L32,12 L32,32 Z" stroke="rgba(0,255,255,0.6)" strokeWidth="1.5" fill="none" />
          <path d="M8,12 L14,15 L14,32" stroke="rgba(0,255,255,0.4)" strokeWidth="1" fill="none" />
          <path d="M32,12 L26,15 L26,32" stroke="rgba(0,255,255,0.4)" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
    <p className="mt-5 text-[11px] tracking-[0.3em] uppercase text-white/30 font-medium">
      Pick Items Below
    </p>
    <p className="mt-1.5 text-[9px] tracking-[0.15em] text-white/15 uppercase">
      They'll appear here
    </p>
  </div>
));

interface ThumbnailChipProps {
  item: { image: string; name: string; category: string };
  isActive: boolean;
  tint: string | undefined;
  onClick: () => void;
  onRemove: (e: React.MouseEvent) => void;
}

const ThumbnailChip = memo(({ item, isActive, tint, onClick, onRemove }: ThumbnailChipProps) => (
  <button
    className={cn(
      'relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all gpu-layer',
      isActive ? 'border-primary shadow-[0_0_10px_rgba(0,255,255,0.5)]' : 'border-white/10 hover:border-white/30'
    )}
    onClick={onClick}
    style={{ transform: 'translateZ(0)' }}
  >
    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
    {tint && (
      <div className="absolute inset-0" style={{ backgroundColor: tint, mixBlendMode: 'color', opacity: 0.65 }} />
    )}
    <button
      className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-black/80 flex items-center justify-center border border-white/20 hover:bg-red-900/80"
      onClick={onRemove}
    >
      <X size={8} className="text-white" />
    </button>
  </button>
));

export const ClothingDisplay = memo(function ClothingDisplay() {
  const { selectedItems, activeDisplayCategory, itemTints, setActiveDisplay, deselectItem, setItemTint, clearTint } =
    useAvatarStore();
  const [imgError, setImgError] = useState(false);

  const selectedList = Object.entries(selectedItems);
  const hasItems = selectedList.length > 0;

  const activeItem = activeDisplayCategory
    ? selectedItems[activeDisplayCategory]
    : selectedList.length > 0
    ? selectedList[selectedList.length - 1][1]
    : null;

  const activeTint = activeItem ? itemTints[activeItem.category] : undefined;

  const handleTintClick = useCallback(
    (hex: string | null) => {
      if (!activeItem) return;
      if (hex === null) clearTint(activeItem.category);
      else setItemTint(activeItem.category, hex);
    },
    [activeItem, setItemTint, clearTint]
  );

  return (
    <div className="absolute inset-x-0 top-0 bg-[#0d0d0d] overflow-hidden" style={{ height: '52vh' }}>
      {/* Ambient glow matching active item color */}
      {activeItem && (
        <div
          className="absolute inset-0 pointer-events-none gpu-layer"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 80%, ${activeTint || activeItem.color}22, transparent 70%)`,
          }}
        />
      )}

      {!hasItems ? (
        <EmptyState />
      ) : (
        <>
          {/* ── Hero Image ── */}
          <div className="absolute inset-0 flex items-center justify-center gpu-layer">
            {activeItem && (
              <div className="relative h-[82%] aspect-square max-w-[52%]">
                <img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover rounded-2xl shadow-2xl animate-fade-in"
                  style={{ transform: 'translateZ(0)' }}
                />
                {/* Tint overlay */}
                {activeTint && (
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{ backgroundColor: activeTint, mixBlendMode: 'color', opacity: 0.6 }}
                  />
                )}
                {/* Info badge */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-white/50 font-medium">
                    {activeItem.brand}
                  </p>
                  <p className="text-xs font-semibold text-white line-clamp-1">{activeItem.name}</p>
                  <p className="text-[10px] text-primary font-black mt-0.5">
                    ₦{activeItem.price.toLocaleString()}
                  </p>
                </div>
                {/* Remove hero item */}
                <button
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:bg-red-900/60 transition-colors"
                  onClick={() => deselectItem(activeItem.category)}
                >
                  <Trash2 size={12} className="text-white/70" />
                </button>
              </div>
            )}
          </div>

          {/* ── Bottom strip: other selected items + color tint ── */}
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-3 flex items-end gap-3 z-10">
            {/* Other item chips */}
            <div className="flex gap-2 flex-1 overflow-x-auto no-scrollbar">
              {selectedList
                .filter(([cat]) => cat !== activeItem?.category)
                .map(([cat, item]) => (
                  <ThumbnailChip
                    key={cat}
                    item={item}
                    isActive={false}
                    tint={itemTints[cat]}
                    onClick={() => setActiveDisplay(cat)}
                    onRemove={(e) => { e.stopPropagation(); deselectItem(cat); }}
                  />
                ))}
            </div>

            {/* Color tint swatches */}
            <div className="flex gap-1.5 flex-shrink-0 items-center">
              {TINT_COLORS.map((c) => (
                <button
                  key={c.label}
                  title={`${c.label}${!c.hex ? ' (remove tint)' : ''}`}
                  onClick={() => handleTintClick(c.hex)}
                  className={cn(
                    'w-5 h-5 rounded-full border-2 flex-shrink-0 transition-transform hover:scale-125 gpu-layer',
                    activeTint === c.hex || (c.hex === null && !activeTint)
                      ? 'border-white scale-125'
                      : 'border-white/20'
                  )}
                  style={{
                    backgroundColor: c.hex ?? 'transparent',
                    background: c.hex
                      ? c.hex
                      : 'conic-gradient(red, orange, yellow, green, cyan, blue, violet, red)',
                    transform: 'translateZ(0)',
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
});
