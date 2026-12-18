'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { APOLOGY_CONFIG } from '@/config/apology.config';

export function PromiseFlipCards() {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    const isNowFlipped = !flippedIds.includes(id);
    setFlippedIds((prev) => (isNowFlipped ? [...prev, id] : prev.filter((x) => x !== id)));
    if (isNowFlipped) {
      confetti({
        particleCount: 18,
        spread: 45,
        origin: { y: 0.6 },
        colors: ['#fb7185', '#fda4af', '#fde68a'],
      });
    }
  };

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
          <Sparkles className="h-3.5 w-3.5 text-rose-300" />
          6 PROMISES FROM MY HEART
        </span>
        <h2 className="font-myanmar mt-1.5 text-xl font-bold text-romantic-gold sm:text-2xl">
          ကိုယ်ပေးမယ့် ကတိ (၆) ချက်
        </h2>
        <p className="font-myanmar mt-1 text-xs text-rose-100/75">
          ကတ်တစ်ခုချင်းစီကို ထိနှိပ်ပြီး ကိုယ့်ရဲ့ကတိလေးတွေ ဖတ်ကြည့်ပေးပါနော် ({flippedIds.length}/6 ဖတ်ပြီး)
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
        {APOLOGY_CONFIG.promises.map((item, idx) => {
          const isFlipped = flippedIds.includes(item.id);
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              onClick={() => toggleCard(item.id)}
              className="perspective-1000 group h-48 w-full text-left focus:outline-none sm:h-52"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT */}
                <div className="backface-hidden rose-glass absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-4 text-center transition group-hover:border-rose-300/60">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-amber-200/90">
                    PROMISE {item.number}
                  </span>
                  <div className="my-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 transition group-hover:scale-110">
                    <Heart className="h-5 w-5 fill-rose-400/50" />
                  </div>
                  <p className="font-myanmar text-xs font-bold text-white">{item.frontMy}</p>
                  <p className="font-editorial mt-0.5 text-xs italic text-rose-200/80">
                    {item.frontEn}
                  </p>
                  <span className="mt-2 text-[9px] tracking-widest text-rose-300/70 uppercase">
                    Tap to Flip
                  </span>
                </div>

                {/* BACK */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-amber-200/55 bg-gradient-to-br from-[#591330] via-[#340c22] to-[#1e0717] p-4 shadow-xl">
                  <div className="flex items-center justify-between text-[10px] text-amber-200">
                    <span>♥ Promise {item.number}</span>
                    <span>Kept Forever</span>
                  </div>
                  <p className="font-myanmar text-xs leading-relaxed font-medium text-rose-50">
                    {item.promiseMy}
                  </p>
                  <p className="font-editorial text-[11px] italic text-amber-100/85">
                    “{item.promiseEn}”
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.section>
  );
}
