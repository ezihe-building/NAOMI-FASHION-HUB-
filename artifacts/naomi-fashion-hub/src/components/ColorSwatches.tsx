import React from 'react';
import { useAvatarStore } from '../store/useAvatarStore';
import { cn } from '@/lib/utils';

const COLORS = [
  { id: 'c1', hex: '#fdf5e6', label: 'Cream' },
  { id: 'c2', hex: '#d2b48c', label: 'Tan' },
  { id: 'c3', hex: '#cd7f32', label: 'Bronze' },
  { id: 'c4', hex: '#8b4513', label: 'Brown' },
  { id: 'c5', hex: '#3e1d04', label: 'Dark Brown' },
  { id: 'c6', hex: '#ff0000', label: 'Red' },
  { id: 'c7', hex: '#ffc0cb', label: 'Pink' },
  { id: 'c8', hex: '#ffffff', label: 'White' },
  { id: 'c9', hex: '#0000ff', label: 'Blue' },
  { id: 'c10', hex: '#000080', label: 'Dark Navy' },
  { id: 'c11', hex: '#800080', label: 'Purple' },
  { id: 'c12', hex: '#00ffff', label: 'Cyan' },
];

export function ColorSwatches() {
  const { skinTone, setSkinTone } = useAvatarStore();

  return (
    <div className="absolute right-4 top-1/4 bottom-1/4 w-10 flex flex-col gap-3 overflow-y-auto no-scrollbar py-4 px-1 z-20">
      {COLORS.map((color) => (
        <button
          key={color.id}
          className={cn(
            "w-8 h-8 rounded-full shadow-lg transition-transform hover:scale-110 flex-shrink-0 border-2",
            skinTone === color.hex ? "border-white scale-110" : "border-transparent"
          )}
          style={{ backgroundColor: color.hex }}
          onClick={() => setSkinTone(color.hex)}
          aria-label={color.label}
        />
      ))}
    </div>
  );
}