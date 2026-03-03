'use client';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { WorkspaceItem } from '../types';
import { motion, AnimatePresence, useMotionValue, animate, PanInfo } from 'framer-motion';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

// ── Snap zones — desk ─────────────────────────────────────────────────────────
const DESK_ZONES = [
  { id: 'dz-center', left: 50, bottom: 21 },
  { id: 'dz-left', left: 36, bottom: 21 },
  { id: 'dz-right', left: 64, bottom: 21 },
  { id: 'dz-back', left: 50, bottom: 30 },
];
const DESK_THRESHOLD = 160;

// ── Background options ────────────────────────────────────────────────────────
const BG_OPTIONS = [
  { id: 'bg1', src: '/images/bg-image.png' },
  { id: 'bg2', src: '/images/bg-image4.png' },
  { id: 'bg2', src: '/images/bg-image5.png' },
];

// ── Room background ───────────────────────────────────────────────────────────
function RoomScene({ src }: { src: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={src}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt="Room background"
          fill
          className="object-cover pointer-events-none"
          priority
        />
      </motion.div>
    </AnimatePresence>
  );
}

// ── Background switcher ───────────────────────────────────────────────────────
function BgSwitcher({ current, onChange }: { current: string; onChange: (src: string) => void }) {
  return (
    <div className="absolute top-[7%] left-3 z-50 flex gap-1.5">
      {BG_OPTIONS.map((bg) => {
        const isActive = current === bg.src;
        return (
          <motion.button
            key={bg.id}
            onClick={() => onChange(bg.src)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-10 h-7 rounded-lg overflow-hidden border-2 transition-colors duration-200 cursor-pointer shadow-md"
            style={{ borderColor: isActive ? 'rgba(251,191,36,0.9)' : 'rgba(255,255,255,0.25)' }}
          >
            <Image src={bg.src} alt={`Room ${bg.id}`} fill className="object-cover" unoptimized />
            {isActive && (
              <div className="absolute inset-0 bg-amber-400/20" />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────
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

// ── Default positions — left-edge based, no CSS transform ─────────────────────
function getAccessoryStyle(acc: WorkspaceItem): React.CSSProperties {
  if (acc.id === 'acc-1') return { bottom: '39%', left: 'calc(50% - 115px)', width: 230, height: 195 };
  if (acc.id === 'acc-2') return { bottom: '38%', left: 'calc(27% - 88px)', width: 175, height: 155 };
  if (acc.id === 'acc-3') return { bottom: '34%', left: 'calc(83% - 90px)', width: 90, height: 150 };
  if (acc.id === 'acc-4') return { bottom: '28%', left: '10%', width: 80, height: 120 };
  if (acc.id === 'acc-5') return { bottom: '31%', left: 'calc(50% - 78px)', width: 155, height: 75 };
  if (acc.defaultSlot === 'left') return { bottom: '39%', left: 'calc(28% - 78px)', width: 155, height: 135 };
  if (acc.defaultSlot === 'right') return { bottom: '36%', left: 'calc(80% - 65px)', width: 130, height: 135 };
  return { bottom: '40%', left: 'calc(50% - 95px)', width: 190, height: 165 };
}

// ── Generic snap helper ───────────────────────────────────────────────────────
function snapToNearest(
  elRef: React.RefObject<HTMLDivElement | null>,
  canvasRef: React.RefObject<HTMLDivElement | null>,
  x: ReturnType<typeof useMotionValue<number>>,
  y: ReturnType<typeof useMotionValue<number>>,
  zones: typeof DESK_ZONES,
  threshold: number,
) {
  const canvas = canvasRef.current?.getBoundingClientRect();
  const el = elRef.current?.getBoundingClientRect();
  if (!canvas || !el) return;

  const cx = el.left + el.width / 2;
  const cy = el.top + el.height / 2;

  let nearest: (typeof zones)[0] | null = null;
  let minDist = threshold;

  for (const zone of zones) {
    const zx = canvas.left + (zone.left / 100) * canvas.width;
    const zy = canvas.bottom - (zone.bottom / 100) * canvas.height;
    const dist = Math.sqrt((cx - zx) ** 2 + (cy - zy) ** 2);
    if (dist < minDist) { minDist = dist; nearest = zone; }
  }

  if (nearest) {
    const zx = canvas.left + (nearest.left / 100) * canvas.width;
    const zy = canvas.bottom - (nearest.bottom / 100) * canvas.height;
    animate(x, x.get() + (zx - cx), { type: 'spring', stiffness: 500, damping: 36 });
    animate(y, y.get() + (zy - cy), { type: 'spring', stiffness: 500, damping: 36 });
  }
}

// ── Desk zone indicators ──────────────────────────────────────────────────────
function DeskZoneIndicators() {
  return (
    <>
      {DESK_ZONES.map((zone, i) => (
        <motion.div
          key={zone.id}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ delay: i * 0.04, duration: 0.18 }}
          className="absolute pointer-events-none z-[12]"
          style={{ left: `${zone.left}%`, bottom: `${zone.bottom}%`, transform: 'translate(-50%, 50%)' }}
        >
          <div className="relative w-20 h-20 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full bg-white/10 border-2 border-white/40"
            />
            <div className="w-2.5 h-2.5 rounded-full bg-white/60" />
          </div>
        </motion.div>
      ))}
    </>
  );
}

// ── Desk item with snap ───────────────────────────────────────────────────────
function DeskItem({
  desk,
  canvasRef,
  onDragStart,
  onDragEnd,
}: {
  desk: WorkspaceItem;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  onDragStart: () => void;
  onDragEnd: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(36); // start offset for entrance animation
  const elRef = useRef<HTMLDivElement>(null);

  // Entrance: animate y from 36 → 0 on mount, same feel as before
  useEffect(() => {
    animate(y, 0, { type: 'spring', stiffness: 240, damping: 26 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, _info: PanInfo) => {
    onDragEnd();
    snapToNearest(elRef, canvasRef, x, y, DESK_ZONES, DESK_THRESHOLD);
  };

  return (
    <motion.div
      ref={elRef}
      drag dragMomentum={false} dragElastic={0.04}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ type: 'spring', stiffness: 240, damping: 26 }}
      whileTap={{ scale: 0.98 }}
      onDragStart={onDragStart}
      onDragEnd={handleDragEnd}
      className="absolute cursor-grab active:cursor-grabbing select-none"
      style={{
        zIndex: 15,
        bottom: '21%', left: '50%', transform: 'translateX(-50%)',
        width: '64%', maxWidth: 560,
        height: '44%',
        x, y,
        touchAction: 'none',
        filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.28))',
      }}
    >
      <Image src={desk.imageUrl} alt={desk.name} fill className="object-contain pointer-events-none" priority unoptimized />
    </motion.div>
  );
}

// ── Draggable accessory — free drag, no snap ──────────────────────────────────
function DraggableItem({ item, idx }: { item: WorkspaceItem; idx: number }) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.04}
      initial={{ opacity: 0, scale: 0.55 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.4, filter: 'blur(4px)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 30, delay: idx * 0.06 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      className="absolute cursor-grab active:cursor-grabbing select-none"
      style={{ ...getAccessoryStyle(item), zIndex: 25 + idx, touchAction: 'none', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.22))' }}
    >
      <Image src={item.imageUrl} alt={item.name} fill className="object-contain pointer-events-none" unoptimized />
    </motion.div>
  );
}

// ── Canvas ────────────────────────────────────────────────────────────────────
export function WorkspaceCanvas() {
  const { desk, chair, accessories } = useWorkspaceStore();
  const hasContent = !!(desk || chair || accessories.length > 0);
  const [isDraggingDesk, setIsDraggingDesk] = useState(false);
  const [bgImage, setBgImage] = useState(BG_OPTIONS[0].src);
  const canvasRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={canvasRef}
      className="relative w-full h-full overflow-hidden rounded-[2rem] shadow-[0_24px_80px_rgba(0,0,0,0.14)]"
      style={{ minHeight: 460 }}
    >
      <RoomScene src={bgImage} />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none z-[1]" />

      {/* Background switcher */}
      <BgSwitcher current={bgImage} onChange={setBgImage} />

      <AnimatePresence>{!hasContent && <EmptyState />}</AnimatePresence>

      {/* Desk snap zone indicators */}
      <AnimatePresence>
        {isDraggingDesk && <DeskZoneIndicators />}
      </AnimatePresence>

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
          <DeskItem
            key={desk.id}
            desk={desk}
            canvasRef={canvasRef}
            onDragStart={() => setIsDraggingDesk(true)}
            onDragEnd={() => setIsDraggingDesk(false)}
          />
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
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-white">
              <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
            </svg>
            <span className="text-[10px] font-semibold text-white tracking-widest uppercase">Drag to arrange</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
