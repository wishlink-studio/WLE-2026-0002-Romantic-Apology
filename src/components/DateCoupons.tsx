'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, CheckCircle2 } from 'lucide-react';
import { APOLOGY_CONFIG } from '@/config/apology.config';
import { sendTelegramAlert } from '@/lib/notify';

export function DateCoupons() {
  const [claimed, setClaimed] = useState<string[]>([]);

  const claimCoupon = (id: string) => {
    if (claimed.includes(id)) return;
    setClaimed((prev) => [...prev, id]);
    const item = APOLOGY_CONFIG.coupons.find((c) => c.id === id);
    if (item) {
      void sendTelegramAlert({
        eventType: 'coupon_claimed',
        title: `🎁 Make-Up Coupon Claimed: ${item.emoji} ${item.titleEn}`,
        details: {
          Coupon: item.titleMy,
          Code: item.code,
        },
      });
    }
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#fb7185', '#fde68a', '#fda4af', '#ffffff'],
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65 }}
      className="rose-glass rounded-[2.2rem] px-5 py-8 sm:px-8"
    >
      <div className="text-center">
        <span className="font-editorial inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
          <Gift className="h-3.5 w-3.5 text-rose-300" />
          PEACE-OFFERING MAKE-UP COUPONS
        </span>
        <h2 className="font-myanmar mt-1.5 text-xl font-bold text-romantic-gold sm:text-2xl">
          ချစ်လေးကြိုက်တဲ့ ချော့ကျွေးကူပွန် ရွေးယူပါ 🎁
        </h2>
        <p className="font-myanmar mt-1 text-xs text-rose-100/75">
          လိုချင်တဲ့ ကူပွန်အားလုံးကို ထိနှိပ်ပြီး ယူထားလို့ရတယ်နော် — ကိုယ်အကုန်လိုက်လျောမယ်!
        </p>
      </div>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        {APOLOGY_CONFIG.coupons.map((c) => {
          const isClaimed = claimed.includes(c.id);
          return (
            <motion.button
              key={c.id}
              type="button"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => claimCoupon(c.id)}
              className={`relative overflow-hidden rounded-2xl border p-4 text-left transition ${
                isClaimed
                  ? 'border-amber-200/70 bg-gradient-to-br from-rose-500/25 via-amber-400/15 to-black/35 shadow-lg'
                  : 'border-rose-200/20 bg-black/35 hover:border-rose-300/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-2xl">{c.emoji}</span>
                {isClaimed ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-300/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                    <CheckCircle2 className="h-3 w-3" /> CLAIMED ♥
                  </span>
                ) : (
                  <span className="rounded-full border border-rose-300/30 px-2.5 py-0.5 text-[10px] font-semibold text-rose-200">
                    Tap to Claim
                  </span>
                )}
              </div>
              <p className="font-myanmar mt-2.5 text-sm font-bold text-white">{c.titleMy}</p>
              <p className="font-editorial text-xs italic text-rose-200/80">{c.titleEn}</p>
              <p className="font-myanmar mt-1.5 text-[11px] leading-relaxed text-rose-100/75">
                {c.descMy}
              </p>
              <div className="mt-3 border-t border-dashed border-rose-200/20 pt-2 font-mono text-[10px] tracking-widest text-amber-200/80">
                CODE: {c.code}
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.section>
  );
}
