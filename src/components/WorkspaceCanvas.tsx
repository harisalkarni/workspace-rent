'use client';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { WorkspaceItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

function RoomScene() {
  return (
    <Image
      src="/images/bg-image.png"
      alt="Room background"
      fill
      className="object-cover pointer-events-none"
      priority
    />
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-5"
      >
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <rect x="6" y="20" width="40" height="26" rx="3" stroke="#c4a870" strokeWidth="1.8" fill="rgba(196,168,112,0.1)" />
          <path d="M6 24 L26 12 L46 24" stroke="#c4a870" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="20" y="30" width="12" height="16" rx="1.5" stroke="#c4a870" strokeWidth="1.4" fill="rgba(196,168,112,0.15)" />
        </svg>
      </motion.div>
      <p className="text-[13px] font-semibold text-stone-400 tracking-wide">Your Bali workspace awaits</p>
      <p className="text-[11px] text-stone-300 mt-1 font-medium">Pick a desk from the left to begin</p>
    </motion.div>
  );
}

function getAccessoryStyle(acc: WorkspaceItem): React.CSSProperties {
  if (acc.id === 'acc-1') return { bottom: '39%', left: '50%', transform: 'translateX(-50%)', width: 230, height: 195 };
  if (acc.id === 'acc-2') return { bottom: '38%', left: '27%', transform: 'translateX(-50%)', width: 175, height: 155 };
  if (acc.id === 'acc-3') return { bottom: '34%', right: '17%', width: 90, height: 150 };
  if (acc.id === 'acc-4') return { bottom: '28%', left: '10%', width: 80, height: 120 };
  if (acc.id === 'acc-5') return { bottom: '31%', left: '50%', transform: 'translateX(-50%)', width: 155, height: 75 };
  if (acc.defaultSlot === 'left') return { bottom: '39%', left: '28%', transform: 'translateX(-50%)', width: 155, height: 135 };
  if (acc.defaultSlot === 'right') return { bottom: '36%', right: '20%', width: 130, height: 135 };
  return { bottom: '40%', left: '50%', transform: 'translateX(-50%)', width: 190, height: 165 };
}

function DraggableItem({ item, idx }: { item: WorkspaceItem; idx: number }) {
  const style = getAccessoryStyle(item);
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.04}
      initial={{ opacity: 0, scale: 0.55, y: -28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.4, filter: 'blur(4px)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 30, delay: idx * 0.06 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      className="absolute cursor-grab active:cursor-grabbing select-none"
      style={{ ...style, zIndex: 25 + idx, touchAction: 'none', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.22))' }}
    >
      <Image src={item.imageUrl} alt={item.name} fill className="object-contain pointer-events-none" unoptimized />
    </motion.div>
  );
}

export function WorkspaceCanvas() {
  const { desk, chair, accessories } = useWorkspaceStore();
  const hasContent = !!(desk || chair || accessories.length > 0);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-[2rem] shadow-[0_24px_80px_rgba(0,0,0,0.14)]" style={{ minHeight: 460 }}>
      {/* Room */}
      <RoomScene />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none z-[1]" />

      {/* Empty state */}
      <AnimatePresence>{!hasContent && <EmptyState />}</AnimatePresence>

      {/* Desk ground shadow */}
      {desk && (
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: '27%', left: '50%', transform: 'translateX(-50%)',
            width: '52%', height: 28,
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, transparent 70%)',
            filter: 'blur(10px)',
            zIndex: 6,
          }}
        />
      )}

      {/* DESK */}
      <AnimatePresence mode="wait">
        {desk && (
          <motion.div
            key={desk.id}
            drag dragMomentum={false} dragElastic={0.04}
            initial={{ opacity: 0, scale: 0.88, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 20 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            whileTap={{ scale: 0.98 }}
            className="absolute cursor-grab active:cursor-grabbing select-none"
            style={{
              zIndex: 15,
              bottom: '21%', left: '50%', transform: 'translateX(-50%)',
              width: '64%', maxWidth: 560,
              height: '44%',
              touchAction: 'none',
              filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.28))',
            }}
          >
            <Image src={desk.imageUrl} alt={desk.name} fill className="object-contain pointer-events-none" priority unoptimized />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACCESSORIES */}
      <AnimatePresence>
        {accessories.map((acc, idx) => (
          <DraggableItem key={acc.id} item={acc} idx={idx} />
        ))}
      </AnimatePresence>

      {/* CHAIR */}
      <AnimatePresence mode="wait">
        {chair && (
          <motion.div
            key={chair.id}
            drag dragMomentum={false} dragElastic={0.04}
            initial={{ opacity: 0, y: 55, scale: 0.82 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.82 }}
            transition={{ type: 'spring', stiffness: 190, damping: 24 }}
            whileTap={{ scale: 0.97 }}
            className="absolute cursor-grab active:cursor-grabbing select-none"
            style={{
              zIndex: 35,
              bottom: '0%', left: '50%', transform: 'translateX(-50%)',
              width: 310, height: 420,
              touchAction: 'none',
              filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.32))',
            }}
          >
            <Image src={chair.imageUrl} alt={chair.name} fill className="object-contain pointer-events-none" priority unoptimized />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag hint */}
      {hasContent && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="flex items-center gap-1.5 bg-white/55 backdrop-blur-lg px-3 py-1.5 rounded-full border border-white/70 shadow-sm">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-stone-400">
              <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
            </svg>
            <span className="text-[10px] font-semibold text-stone-400 tracking-widest uppercase">Drag to arrange</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
