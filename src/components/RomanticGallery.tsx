'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { APOLOGY_CONFIG } from '@/config/apology.config';

export function RomanticGallery() {
  const memories = APOLOGY_CONFIG.memories;
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const current = activeIdx !== null ? memories[activeIdx] : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
      className="space-y-5"
    >
      <div className="text-center">
        <span className="font-editorial inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
          <Camera className="h-3.5 w-3.5 text-rose-300" />
          SWEET MOMENTS WE CHERISH
        </span>
        <h2 className="font-myanmar mt-1.5 text-xl font-bold text-romantic-gold sm:text-2xl">
          တို့နှစ်ယောက်ရဲ့ ချိုမြိန်တဲ့ အမှတ်တရများ
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {memories.map((m, idx) => (
          <motion.button
            key={m.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            whileHover={{ scale: 1.04, rotate: 0, y: -5 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveIdx(idx)}
            className={`rose-glass group overflow-hidden rounded-2xl p-2.5 text-left transition duration-300 hover:border-rose-300/65 ${m.tiltClass}`}
          >
            <div className="relative h-36 w-full overflow-hidden rounded-xl sm:h-44">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.imageUrl}
                alt={m.titleMy}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="px-1 pb-1 pt-2.5">
              <p className="font-myanmar line-clamp-1 text-xs font-bold text-white">{m.titleMy}</p>
              <p className="font-editorial text-[11px] italic text-rose-200/80">{m.titleEn}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-lg"
          >
            <motion.div
              key={current.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="rose-glass relative w-full max-w-md overflow-hidden rounded-3xl"
            >
              <div className="relative h-72 w-full bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={current.imageUrl} alt={current.titleMy} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx - 1 + memories.length) % memories.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx + 1) % memories.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2 text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6">
                <p className="font-editorial text-sm italic text-amber-200">{current.titleEn}</p>
                <h3 className="font-myanmar mt-1 text-lg font-bold text-white">{current.titleMy}</h3>
                <p className="font-myanmar mt-2 text-xs leading-relaxed text-rose-100/85">
                  {current.captionMy}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
