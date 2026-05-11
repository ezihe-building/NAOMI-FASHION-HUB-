import React from 'react';
import { X, RotateCcw, RotateCw, Camera } from 'lucide-react';
import { AvatarViewer } from '../components/AvatarViewer';
import { BottomPanel } from '../components/BottomPanel';
import { ColorSwatches } from '../components/ColorSwatches';
import { useAvatarStore } from '../store/useAvatarStore';

export default function Home() {
  const { undo, redo, historyIndex, history } = useAvatarStore();

  return (
    <div className="relative w-full h-[100dvh] bg-[#111111] overflow-hidden text-foreground">
      {/* 3D Viewer Background */}
      <AvatarViewer />

      {/* Top Bar (Glassmorphism) */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-4 pt-safe backdrop-blur-md bg-black/20 border-b border-white/5">
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-xl transition-colors">
          <X size={20} />
        </button>
        
        <div className="flex flex-col items-center">
          <h1 className="text-xs font-bold tracking-[0.2em] text-white/90">NAOMI FASHION HUB</h1>
          <p className="text-[9px] text-white/50 tracking-widest uppercase mt-0.5">See It Then Be It</p>
        </div>

        <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors">
          Save
        </button>
      </div>

      {/* Color Swatches */}
      <ColorSwatches />

      {/* 3D Area Controls */}
      <div className="absolute bottom-[50vh] left-0 right-0 z-20 px-4 pb-4 flex justify-between items-end pointer-events-none">
        {/* Undo/Redo */}
        <div className="flex gap-2 pointer-events-auto">
          <button 
            className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white disabled:opacity-30 transition-all hover:bg-black/60"
            onClick={undo}
            disabled={historyIndex === 0}
          >
            <RotateCcw size={20} />
          </button>
          <button 
            className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white disabled:opacity-30 transition-all hover:bg-black/60"
            onClick={redo}
            disabled={historyIndex === history.length - 1}
          >
            <RotateCw size={20} />
          </button>
        </div>

        {/* Camera */}
        <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white pointer-events-auto transition-all hover:bg-black/60">
          <Camera size={20} />
        </button>
      </div>

      {/* Bottom Panel */}
      <BottomPanel />
    </div>
  );
}