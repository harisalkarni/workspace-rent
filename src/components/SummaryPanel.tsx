'use client';
import { useState } from 'react';
import { useWorkspaceStore } from '../store/useWorkspaceStore';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, Check, Sparkles, MapPin, Calendar, ArrowRight } from 'lucide-react';

// ── Floating cart button ──────────────────────────────────────────────────────
function CartButton({ total, count, onClick }: { total: number; count: number; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ y: 40, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: 40, opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className="flex items-center gap-3 bg-stone-900 hover:bg-stone-800 text-white rounded-2xl px-5 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/8 cursor-pointer"
    >
      {/* Icon */}
      <div className="relative">
        <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/25 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
          </svg>
        </div>
        {count > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-stone-900 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
            {count}
          </span>
        )}
      </div>
      {/* Label */}
      <div className="text-left">
        <p className="text-[11px] font-semibold text-stone-400 leading-none mb-0.5">Your setup</p>
        <p className="text-base font-bold leading-none text-white">${total}<span className="text-xs font-medium text-stone-400">/mo</span></p>
      </div>
      {/* Arrow */}
      <div className="ml-1 w-7 h-7 rounded-lg bg-amber-400 flex items-center justify-center">
        <ArrowRight size={14} className="text-stone-900" />
      </div>
    </motion.button>
  );
}

// ── Full checkout modal ───────────────────────────────────────────────────────
function CheckoutModal({ onClose }: { onClose: () => void }) {
  const desk = useWorkspaceStore(s => s.desk);
  const chair = useWorkspaceStore(s => s.chair);
  const accessories = useWorkspaceStore(s => s.accessories);
  const clearWorkspace = useWorkspaceStore(s => s.clearWorkspace);
  const total = (desk?.price ?? 0) + (chair?.price ?? 0) + accessories.reduce((sum, a) => sum + a.price, 0);
  const [submitted, setSubmitted] = useState(false);

  const allItems = [
    ...(desk ? [{ ...desk, label: 'Desk' }] : []),
    ...(chair ? [{ ...chair, label: 'Chair' } ] : []),
    ...accessories.map(a => ({ ...a, label: 'Extra' })),
  ];

  const handleRent = () => {
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
      />

      {/* Modal card */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-[0_32px_80px_rgba(0,0,0,0.22)] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div key="checkout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Header */}
              <div className="relative bg-stone-900 px-7 pt-7 pb-6 overflow-hidden">
                {/* Ambient glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
                <button
                  onClick={onClose}
                  className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors"
                >
                  <X size={15} className="text-white/70" />
                </button>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={14} className="text-amber-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Ready to rent</span>
                </div>
                <h2 className="text-2xl font-black text-white leading-tight tracking-tight mb-1">Your workspace setup</h2>
                <p className="text-stone-400 text-sm">Curated for your Bali adventure 🌴</p>
              </div>

              {/* Items list */}
              <div className="px-7 py-5 space-y-3 max-h-[260px] overflow-y-auto">
                {allItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-100 relative flex-shrink-0 overflow-hidden">
                      <Image src={item.imageUrl} alt={item.name} fill className="object-contain p-1.5 mix-blend-multiply" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-stone-800 truncate">{item.name}</p>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">{item.label}</span>
                    </div>
                    <span className="text-sm font-bold text-stone-700 tabular-nums">${item.price}<span className="text-xs font-medium text-stone-400">/mo</span></span>
                  </motion.div>
                ))}
              </div>

              {/* Divider */}
              <div className="mx-7 h-px bg-stone-100" />

              {/* Footer */}
              <div className="px-7 py-5">
                {/* Info pills */}
                <div className="flex gap-2 mb-5">
                  <div className="flex items-center gap-1.5 bg-stone-50 border border-stone-100 rounded-xl px-3 py-2 text-[11px] font-semibold text-stone-500">
                    <MapPin size={11} className="text-amber-500" />
                    Bali, Indonesia
                  </div>
                  <div className="flex items-center gap-1.5 bg-stone-50 border border-stone-100 rounded-xl px-3 py-2 text-[11px] font-semibold text-stone-500">
                    <Calendar size={11} className="text-amber-500" />
                    Monthly rental
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-end justify-between mb-5">
                  <div>
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-0.5">Total per month</p>
                    <p className="text-3xl font-black text-stone-900 tracking-tight">${total}</p>
                  </div>
                  <p className="text-[11px] text-stone-400 text-right leading-snug max-w-[140px]">
                    Cancel or upgrade<br />anytime. No commitment.
                  </p>
                </div>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleRent}
                  className="relative w-full bg-stone-900 hover:bg-stone-800 text-white font-black py-4 rounded-2xl overflow-hidden flex items-center justify-center gap-2.5 group transition-colors"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative z-10 text-[15px]">Rent This Setup</span>
                  <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <p className="text-center text-[10px] text-stone-400 mt-3 font-medium">
                  Free delivery & setup · Swap items anytime
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-10 py-14 flex flex-col items-center text-center"
            >
              {/* Success icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center mb-6 shadow-[0_8px_32px_rgba(251,191,36,0.4)]"
              >
                <Check size={36} strokeWidth={3} className="text-white" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-2xl font-black text-stone-900 mb-2"
              >
                Workspace booked! 🌴
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-stone-500 text-sm leading-relaxed mb-8 max-w-[280px]"
              >
                Your setup is confirmed. The monis.rent team will be in touch to arrange delivery and setup.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="w-full"
              >
                <button
                  onClick={() => { clearWorkspace(); onClose(); setSubmitted(false); }}
                  className="w-full bg-stone-900 text-white font-bold py-3.5 rounded-2xl hover:bg-stone-800 transition-colors text-sm"
                >
                  Design another workspace
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export function SummaryPanel() {
  const [open, setOpen] = useState(false);
  const desk = useWorkspaceStore(s => s.desk);
  const chair = useWorkspaceStore(s => s.chair);
  const accessories = useWorkspaceStore(s => s.accessories);
  const total = (desk?.price ?? 0) + (chair?.price ?? 0) + accessories.reduce((sum, a) => sum + a.price, 0);
  const count = (desk ? 1 : 0) + (chair ? 1 : 0) + accessories.length;

  if (count === 0) return null;

  return (
    <>
      <AnimatePresence>
        {!open && <CartButton total={total} count={count} onClick={() => setOpen(true)} />}
      </AnimatePresence>

      <AnimatePresence>
        {open && <CheckoutModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
