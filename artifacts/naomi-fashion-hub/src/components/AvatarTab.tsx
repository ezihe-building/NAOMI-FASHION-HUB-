import React from 'react';

const FEATURES = [
  { id: 'hair', name: 'Hair' },
  { id: 'eyes', name: 'Eyes' },
  { id: 'nose', name: 'Nose' },
  { id: 'lips', name: 'Lips' },
  { id: 'marks', name: 'Marks' },
];

export function AvatarTab() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto no-scrollbar border-b border-border">
        {FEATURES.map((feature) => (
          <button
            key={feature.id}
            className="whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium bg-muted text-muted-foreground hover:text-foreground hover:bg-card border border-border"
          >
            {feature.name}
          </button>
        ))}
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square bg-card border border-border rounded-xl flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
              <svg viewBox="0 0 50 50" className="w-12 h-12 text-muted-foreground">
                <circle cx="25" cy="25" r="20" fill="currentColor" opacity="0.5" />
                <path d="M15 20 Q25 10 35 20" stroke="currentColor" fill="none" strokeWidth="2" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}