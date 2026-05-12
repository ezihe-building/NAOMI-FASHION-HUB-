import React, { memo } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, RotateCcw, RotateCw, Camera } from 'lucide-react';
import { Logo } from '../components/Logo';
import { ClothingDisplay } from '../components/ClothingDisplay';
import { BottomPanel } from '../components/BottomPanel';
import { useAvatarStore } from '../store/useAvatarStore';

const TopBar = memo(function TopBar() {
  const [, navigate] = useLocation();
  const { undo, redo, historyIndex, history } = useAvatarStore();
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <>
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-2.5 pt-safe backdrop-blur-xl bg-black/40 border-b border-white/5 gpu-layer">
        <button
          onClick={() => navigate('/')}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white/8 text-white hover:bg-white/15 transition-colors"
        >
          <ArrowLeft size={17} />
        </button>
        <Logo size="sm" />
        <button className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all">
          Save
        </button>
      </div>

      <div
        className="absolute z-20 px-4 pb-3 flex justify-between items-end pointer-events-none gpu-layer"
        style={{ bottom: '50vh', left: 0, right: 0 }}
      >
        <div className="flex gap-2 pointer-events-auto">
          <button
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white disabled:opacity-25 hover:bg-black/70 transition-colors"
            onClick={undo}
            disabled={!canUndo}
          >
            <RotateCcw size={16} />
          </button>
          <button
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white disabled:opacity-25 hover:bg-black/70 transition-colors"
            onClick={redo}
            disabled={!canRedo}
          >
            <RotateCw size={16} />
          </button>
        </div>
        <button className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white pointer-events-auto hover:bg-black/70 transition-colors">
          <Camera size={16} />
        </button>
      </div>
    </>
  );
});

export default memo(function Home() {
  return (
    <div className="relative w-full h-[100dvh] bg-[#0d0d0d] overflow-hidden text-foreground">
      <ClothingDisplay />
      <TopBar />
      <BottomPanel />
    </div>
  );
});
