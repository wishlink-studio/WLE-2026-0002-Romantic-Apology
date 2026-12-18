'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { APOLOGY_CONFIG } from '@/config/apology.config';

interface ApologyEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function ApologyEnvelope({ isOpen, onOpen }: ApologyEnvelopeProps) {
  const [opening, setOpening] = useState(false);

  const handleUnseal = () => {
    if (opening) return;
    setOpening(true);
    const colors = ['#fb7185', '#fda4af', '#fde68a', '#f43f5e', '#ffffff'];
    confetti({ particleCount: 85, spread: 90, origin: { y: 0.55 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 50, angle: 60, spread: 65, origin: { x: 0.1, y: 0.6 }, colors });
      confetti({ particleCount: 50, angle: 120, spread: 65, origin: { x: 0.9, y: 0.6 }, colors });
    }, 200);
    setTimeout(onOpen, 460);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="apology-envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.07, filter: 'blur(12px)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#08020b] px-5 text-center"
        >
          {/* Soft Candlelit Roses Background */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={APOLOGY_CONFIG.heroImageUrl}
              alt=""
              className="h-full w-full scale-110 object-cover opacity-30 blur-md"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,10,32,0.62)_0%,rgba(8,2,11,0.96)_76%)]" />
          </div>

          <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-rose-300/20 sm:inset-7" />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={opening ? { scale: 1.05, opacity: 0.8 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="rose-glass relative z-10 flex w-full max-w-sm flex-col items-center overflow-hidden rounded-[2.2rem] px-6 py-9 shadow-[0_30px_90px_rgba(0,0,0,0.92)]"
          >
            <div className="shimmer-sweep pointer-events-none absolute inset-0" />

            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/35 bg-rose-500/15 px-4 py-1 text-[10px] font-bold tracking-[0.24em] text-rose-200 uppercase">
              <Sparkles className="h-3 w-3 text-amber-200" />
              {APOLOGY_CONFIG.intro.eyebrowEn}
            </span>

            <div className="relative mt-5 h-24 w-24">
              <span className="animate-spin-slow absolute -inset-1.5 rounded-full border border-dashed border-rose-300/55" />
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-rose-200/80 shadow-xl shadow-rose-600/35">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={APOLOGY_CONFIG.heroImageUrl}
                  alt="Romantic Roses"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <h1 className="font-myanmar mt-5 text-xl font-bold text-romantic-gold sm:text-2xl">
              {APOLOGY_CONFIG.intro.titleMy}
            </h1>
            <p className="font-editorial mt-1 text-xl italic text-rose-100/90">
              For {APOLOGY_CONFIG.girlfriendNameEn}
            </p>

            {/* Pulsing Velvet Heart Wax Seal */}
            <motion.button
              type="button"
              onClick={handleUnseal}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="group relative mt-6 flex h-28 w-28 items-center justify-center rounded-full focus:outline-none"
              aria-label="Open apology letter"
            >
              <span
                className="absolute inset-0 animate-ping rounded-full bg-rose-500/25"
                style={{ animationDuration: '2s' }}
              />
              <span className="relative flex h-22 w-22 flex-col items-center justify-center rounded-full border-2 border-rose-100/80 bg-gradient-to-br from-[#fb7185] via-[#e11d48] to-[#881337] shadow-[0_14px_45px_rgba(244,63,94,0.6)]">
                <Heart className="animate-heartbeat h-9 w-9 fill-white text-white" />
                <span className="mt-0.5 text-[8px] font-bold tracking-[0.22em] text-rose-100 uppercase">
                  OPEN
                </span>
              </span>
            </motion.button>

            <p className="font-myanmar mt-5 text-xs leading-relaxed text-rose-100/80">
              {APOLOGY_CONFIG.intro.subtitleMy}
            </p>

            <button
              type="button"
              onClick={handleUnseal}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-[#f43f5e] via-[#fb7185] to-[#fda4af] px-6 py-3 text-xs font-extrabold text-[#1c0610] shadow-xl shadow-rose-500/30 transition hover:brightness-110 active:scale-95"
            >
              {APOLOGY_CONFIG.intro.buttonMy} • {APOLOGY_CONFIG.intro.buttonEn}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
