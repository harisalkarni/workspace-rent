'use client';
import { useState } from 'react';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { DESKS, CHAIRS, ACCESSORIES } from '../lib/data';
import { WorkspaceItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, X } from 'lucide-react';
import Image from 'next/image';
import { cn } from '../lib/utils';

type Tab = 'DESK' | 'CHAIR' | 'ACCESSORY';

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: 'DESK', label: 'Desks', emoji: '🪵' },
  { id: 'CHAIR', label: 'Chairs', emoji: '🪑' },
  { id: 'ACCESSORY', label: 'Extras', emoji: '✨' },
];

function ItemCard({
  item,
  isSelected,
  onClick,
  isAccessory,
}: {
  item: WorkspaceItem;
  isSelected: boolean;
  onClick: () => void;
  isAccessory: boolean;
}) {
  return (
    <motion.button
      layout
      whileHover={{ y: -3, scale: 1.015 }}
      whileTap={{ scale: 0.975 }}
      onClick={onClick}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={cn(
        'relative w-full text-left rounded-[1.4rem] border-2 cursor-pointer transition-colors duration-300 overflow-hidden group',
        isSelected
          ? 'border-amber-400/70 bg-gradient-to-br from-amber-50/80 to-orange-50/40 shadow-[0_4px_20px_rgba(200,169,110,0.22)]'
          : 'border-stone-100 bg-white/90 hover:border-stone-200 shadow-sm hover:shadow-lg',
      )}
    >
      {/* Tag */}
      {item.tag && (
        <span className={cn(
          'absolute top-3 left-3 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full z-10',
          isSelected ? 'bg-amber-400/20 text-amber-700' : 'bg-stone-100 text-stone-500',
        )}>
          {item.tag}
        </span>
      )}

      {/* Select indicator */}
      <div className={cn(
        'absolute top-3 right-3 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300',
        isSelected
          ? 'bg-amber-400 shadow-md scale-100 opacity-100'
          : 'bg-stone-100 scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100',
      )}>
        {isSelected
          ? <Check size={13} strokeWidth={3} className="text-white" />
          : isAccessory
            ? <Plus size={13} strokeWidth={2.5} className="text-stone-400" />
            : <Check size={13} strokeWidth={3} className="text-stone-400" />
        }
      </div>

      {/* Image */}
      <div className={cn(
        'relative mx-auto mt-7 mb-2 transition-transform duration-300 group-hover:scale-105',
        isAccessory ? 'w-20 h-20' : 'w-28 h-28',
      )}>
        <Image src={item.imageUrl} alt={item.name} fill className="object-contain mix-blend-multiply" />
      </div>

      {/* Info */}
      <div className="px-3 pb-3 pt-1">
        <p className={cn(
          'text-[13px] font-bold leading-tight mb-1 transition-colors',
          isSelected ? 'text-amber-900' : 'text-stone-800',
        )}>
          {item.name}
        </p>
        {item.description && (
          <p className="text-[11px] text-stone-400 leading-snug mb-2 line-clamp-2">
            {item.description}
          </p>
        )}
        <div className={cn(
          'inline-flex items-center gap-0.5 text-[12px] font-bold rounded-lg px-2 py-0.5 transition-colors',
          isSelected ? 'bg-amber-400/15 text-amber-700' : 'bg-stone-50 text-stone-500',
        )}>
          <span className="text-[10px] font-semibold">$</span>
          <span>{item.price}</span>
          <span className="text-[9px] font-medium text-stone-400 ml-0.5">/mo</span>
        </div>
      </div>
    </motion.button>
  );
}

export function ItemSelector() {
  const [activeTab, setActiveTab] = useState<Tab>('DESK');
  const { desk, chair, accessories, setDesk, setChair, addAccessory, removeAccessory } = useWorkspaceStore();

  const getIsSelected = (item: WorkspaceItem) => {
    if (item.category === 'DESK') return desk?.id === item.id;
    if (item.category === 'CHAIR') return chair?.id === item.id;
    return !!accessories.find(a => a.id === item.id);
  };

  const handleClick = (item: WorkspaceItem) => {
    if (item.category === 'DESK') setDesk(item);
    else if (item.category === 'CHAIR') setChair(item);
    else {
      if (getIsSelected(item)) removeAccessory(item.id);
      else addAccessory(item);
    }
  };

  const items = activeTab === 'DESK' ? DESKS : activeTab === 'CHAIR' ? CHAIRS : ACCESSORIES;
  const extrasCount = accessories.length;

  return (
    <div className="w-full h-full flex flex-col bg-white/70 backdrop-blur-2xl rounded-[2rem] border border-white/80 shadow-[0_8px_40px_rgba(0,0,0,0.07)] overflow-hidden">
      {/* Tab bar */}
      <div className="px-4 pt-4 pb-3 shrink-0">
        <div className="flex gap-1 p-1 bg-stone-100/70 rounded-[1.1rem]">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const badge = tab.id === 'ACCESSORY' && extrasCount > 0 ? extrasCount : null;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileTap={{ scale: 0.97 }}
                className={cn(
                  'flex-1 relative flex items-center justify-center gap-1.5 py-2.5 rounded-[0.85rem] text-xs font-semibold transition-colors duration-200',
                  isActive ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-400 hover:text-stone-600',
                )}
              >
                <span className="text-sm leading-none">{tab.emoji}</span>
                <span className="truncate">{tab.label}</span>
                {badge && (
                  <span className="absolute -top-1 -right-0.5 bg-amber-400 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Item grid */}
      <div className="flex-1 overflow-y-auto px-4 pb-5 min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={cn(
              'grid gap-3',
              activeTab === 'ACCESSORY' ? 'grid-cols-1' : 'grid-cols-2',
            )}
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.22 }}
              >
                <ItemCard
                  item={item}
                  isSelected={getIsSelected(item)}
                  onClick={() => handleClick(item)}
                  isAccessory={item.category === 'ACCESSORY'}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Active accessories strip */}
      <AnimatePresence>
        {accessories.length > 0 && activeTab !== 'ACCESSORY' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 pb-4 shrink-0 overflow-hidden"
          >
            <div className="bg-amber-50/80 border border-amber-200/50 rounded-xl p-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 mb-2 px-0.5">Added extras</p>
              <div className="flex flex-wrap gap-1.5">
                {accessories.map((acc) => (
                  <motion.button
                    key={acc.id}
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.75, opacity: 0 }}
                    onClick={() => removeAccessory(acc.id)}
                    className="flex items-center gap-1 bg-white/80 border border-amber-200/60 rounded-lg px-2 py-1 text-[11px] font-semibold text-stone-600 hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-colors group"
                  >
                    <span>{acc.name}</span>
                    <X size={10} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
