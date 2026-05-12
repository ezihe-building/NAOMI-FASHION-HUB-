import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, LucideIcon } from 'lucide-react';
import { FashionTab } from './FashionTab';
import { ClosetTab } from './ClosetTab';
import { AvatarTab } from './AvatarTab';
import { cn } from '@/lib/utils';

type Tab = 'fashion' | 'closet' | 'avatar';

const TABS: { id: Tab; label: string; Icon: LucideIcon }[] = [
  { id: 'fashion', label: 'Fashion', Icon: ShoppingBag },
  { id: 'closet',  label: 'Closet',  Icon: Heart },
  { id: 'avatar',  label: 'Avatar',  Icon: User },
];

const PANEL_SPRING = { type: 'spring' as const, damping: 30, stiffness: 260, mass: 0.8 };

export const BottomPanel = memo(function BottomPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('fashion');
  const activeIndex = TABS.findIndex((t) => t.id === activeTab);

  return (
    <motion.div
      className="bottom-panel-container absolute bottom-0 left-0 right-0 glass rounded-t-3xl overflow-hidden flex flex-col z-30"
      style={{ height: '50vh' }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={PANEL_SPRING}
    >
      {/* Drag handle */}
      <div className="flex justify-center py-2.5 cursor-grab active:cursor-grabbing flex-shrink-0">
        <div className="w-10 h-1 rounded-full bg-white/20" />
      </div>

      {/* Tab bar */}
      <div className="flex justify-around px-6 mb-1 flex-shrink-0">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              className={cn(
                'flex flex-col items-center gap-1 py-1.5 px-5 rounded-xl transition-colors duration-150',
                active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground/70'
              )}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={19} className={active ? 'fill-foreground' : ''} />
              <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Sliding underline indicator */}
      <div className="relative h-px bg-border flex-shrink-0 mx-4 mb-1">
        <motion.div
          className="absolute top-0 h-px bg-primary rounded-full"
          style={{ width: '33.33%' }}
          animate={{ left: `${activeIndex * 33.33}%` }}
          transition={{ type: 'spring', damping: 35, stiffness: 400 }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            className="absolute inset-0"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            {activeTab === 'fashion' && <FashionTab />}
            {activeTab === 'closet'  && <ClosetTab />}
            {activeTab === 'avatar'  && <AvatarTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
});
