import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User } from 'lucide-react';
import { FashionTab } from './FashionTab';
import { ClosetTab } from './ClosetTab';
import { AvatarTab } from './AvatarTab';
import { cn } from '@/lib/utils';

type Tab = 'fashion' | 'closet' | 'avatar';

export function BottomPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('fashion');

  return (
    <motion.div 
      className="absolute bottom-0 left-0 right-0 h-[50vh] glass-panel rounded-t-3xl overflow-hidden flex flex-col z-30"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
    >
      {/* Drag Handle */}
      <div className="w-full flex justify-center py-3 cursor-grab active:cursor-grabbing">
        <div className="w-12 h-1.5 rounded-full bg-muted-foreground/30"></div>
      </div>

      {/* Tabs */}
      <div className="flex justify-around px-4 mb-2">
        <button
          className={cn(
            "flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors",
            activeTab === 'fashion' ? "text-foreground" : "text-muted-foreground hover:text-foreground/80"
          )}
          onClick={() => setActiveTab('fashion')}
        >
          <ShoppingBag size={20} className={activeTab === 'fashion' ? "fill-foreground" : ""} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Fashion</span>
        </button>
        <button
          className={cn(
            "flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors",
            activeTab === 'closet' ? "text-foreground" : "text-muted-foreground hover:text-foreground/80"
          )}
          onClick={() => setActiveTab('closet')}
        >
          <Heart size={20} className={activeTab === 'closet' ? "fill-foreground text-foreground" : ""} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Closet</span>
        </button>
        <button
          className={cn(
            "flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors",
            activeTab === 'avatar' ? "text-foreground" : "text-muted-foreground hover:text-foreground/80"
          )}
          onClick={() => setActiveTab('avatar')}
        >
          <User size={20} className={activeTab === 'avatar' ? "fill-foreground" : ""} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Avatar</span>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            {activeTab === 'fashion' && <FashionTab />}
            {activeTab === 'closet' && <ClosetTab />}
            {activeTab === 'avatar' && <AvatarTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}