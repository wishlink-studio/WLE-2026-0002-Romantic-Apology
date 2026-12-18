'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Send } from 'lucide-react';
import { APOLOGY_CONFIG } from '@/config/apology.config';
import { sendTelegramAlert } from '@/lib/notify';

export function ForgiveMeCard() {
  const [noCount, setNoCount] = useState(0);
  const [forgiven, setForgiven] = useState(false);
  const [dodgePos, setDodgePos] = useState({ x: 0, y: 0 });
  const [replyNote, setReplyNote] = useState('');
  const [savedReply, setSavedReply] = useState('');
  const [sending, setSending] = useState(false);

  const pleadingText =
    APOLOGY_CONFIG.pleadingLines[Math.min(noCount, APOLOGY_CONFIG.pleadingLines.length - 1)];

  const handleStillMad = () => {
    setNoCount((c) => c + 1);
    // Playfully hop the button within safe bounds so it never leaves the card
    const rx = (Math.random() - 0.5) * 90;
    const ry = (Math.random() - 0.5) * 32;
    setDodgePos({ x: rx, y: ry });
  };

  const handleForgive = () => {
    setForgiven(true);
    void sendTelegramAlert({
      eventType: 'forgiven',
      title: '💖 SHE FORGAVE YOU!',
      details: {
        Recipient: `${APOLOGY_CONFIG.girlfriendNameMy} (${APOLOGY_CONFIG.girlfriendNameEn})`,
        'Still Mad Clicks Before Forgiving': noCount,
        Status: 'Official Peace Treaty Unlocked ♥',
      },
    });
    const palette = ['#f43f5e', '#fb7185', '#fda4af', '#fde68a', '#ffffff'];
    confetti({ particleCount: 110, spread: 95, origin: { y: 0.6 }, colors: palette });
    setTimeout(() => {
      confetti({ particleCount: 75, angle: 60, spread: 70, origin: { x: 0.08, y: 0.65 }, colors: palette });
      confetti({ particleCount: 75, angle: 120, spread: 70, origin: { x: 0.92, y: 0.65 }, colors: palette });
    }, 260);
    setTimeout(() => {
      confetti({ particleCount: 90, spread: 110, origin: { y: 0.4 }, colors: palette });
    }, 580);
  };

  const sendHugReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyNote.trim() || sending) return;
    const trimmed = replyNote.trim();
    setSending(true);
    await sendTelegramAlert({
      eventType: 'reply_message',
      title: '💌 New Reply Message From Your Girlfriend',
      message: trimmed,
      details: {
        From: `${APOLOGY_CONFIG.girlfriendNameMy} (${APOLOGY_CONFIG.girlfriendNameEn})`,
        Forgiven: 'Yes ♥',
      },
    });
    setSending(false);
    setSavedReply(trimmed);
    setReplyNote('');
    confetti({ particleCount: 55, spread: 75, origin: { y: 0.7 }, colors: ['#fb7185', '#fde68a', '#ffffff'] });
  };

  const yesScale = Math.min(1 + noCount * 0.09, 1.38);
  const noScale = Math.max(1 - noCount * 0.08, 0.72);

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      className="rose-glass relative overflow-hidden rounded-[2.4rem] px-6 py-9 text-center sm:px-9"
    >
      <div className="shimmer-sweep pointer-events-none absolute inset-0" />

      <AnimatePresence mode="wait">
        {!forgiven ? (
          <motion.div
            key="ask-forgive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 shadow-lg shadow-rose-500/20">
              <Heart className="animate-heartbeat h-8 w-8 fill-rose-400 text-rose-400" />
            </div>

            <span className="font-editorial mt-4 block text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
              ONE FINAL QUESTION
            </span>
            <h2 className="font-myanmar mt-1.5 text-2xl font-extrabold text-romantic-gold sm:text-3xl">
              ကိုယ့်ကို ခွင့်လွှတ်ပေးနိုင်မလား ချစ်လေး?
            </h2>
            <p className="font-editorial mt-1 text-base italic text-rose-100/85">
              Will you forgive me and let me hold you close again?
            </p>

            {noCount > 0 && (
              <motion.p
                key={noCount}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-myanmar mt-3 inline-block rounded-full border border-amber-200/40 bg-amber-300/15 px-4 py-1 text-xs font-semibold text-amber-100"
              >
                {pleadingText}
              </motion.p>
            )}

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.button
                type="button"
                animate={{ scale: yesScale }}
                whileHover={{ scale: yesScale + 0.05 }}
                whileTap={{ scale: yesScale - 0.05 }}
                onClick={handleForgive}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f43f5e] via-[#fb7185] to-[#fde68a] px-8 py-3.5 text-sm font-extrabold text-[#1e0510] shadow-[0_14px_45px_rgba(244,63,94,0.5)] transition hover:brightness-110"
              >
                <Heart className="h-4 w-4 fill-[#1e0510]" />
                ခွင့်လွှတ်တယ် ♥ (Yes, I Forgive You)
              </motion.button>

              <motion.button
                type="button"
                animate={{ x: dodgePos.x, y: dodgePos.y, scale: noScale }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                onClick={handleStillMad}
                className="rounded-full border border-rose-200/30 bg-black/35 px-5 py-2.5 text-xs font-semibold text-rose-200/80 transition hover:bg-black/55"
              >
                {noCount === 0 ? 'မခွင့်လွှတ်သေးဘူး 🥺' : 'စိတ်ဆိုးတုန်းပဲ 😤'}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="forgiven-certificate"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 170, damping: 16 }}
            className="relative z-10 space-y-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/50 bg-amber-300/15 px-4 py-1 text-[10px] font-bold tracking-[0.24em] text-amber-200 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              OFFICIAL PEACE TREATY & FORGIVENESS CERTIFICATE
            </span>

            <h2 className="font-myanmar text-2xl font-extrabold text-romantic-gold sm:text-3xl">
              ကျေးဇူးအများကြီးတင်ပါတယ် ချစ်လေး! ♥🌹
            </h2>

            <p className="font-myanmar mx-auto max-w-md text-xs leading-relaxed text-rose-50/90 sm:text-sm">
              ကိုယ့်ကို ခွင့်လွှတ်ပေးတဲ့အတွက် ကမ္ဘာပေါ်မှာ အပျော်ဆုံးပါပဲ! အခုချက်ချင်း ချစ်လေးကြိုက်တဲ့ မုန့်နဲ့ ပန်းစည်းလေးယူပြီး လာချော့ပါ့မယ်နော် ♥
            </p>

            <div className="mx-auto max-w-sm rounded-2xl border border-amber-200/45 bg-gradient-to-br from-rose-500/20 via-black/40 to-amber-500/15 p-4 text-xs text-amber-100">
              <p className="font-editorial text-sm italic">Signed With Love</p>
              <p className="font-myanmar mt-1 font-bold text-white">
                {APOLOGY_CONFIG.senderNameMy} ♥ {APOLOGY_CONFIG.girlfriendNameMy}
              </p>
              <p className="mt-1 font-mono text-[10px] text-rose-200/80">
                STATUS: FORGIVEN • UNLIMITED HUGS ACTIVATED
              </p>
            </div>

            {!savedReply ? (
              <form onSubmit={sendHugReply} className="mx-auto max-w-md space-y-2.5 pt-2">
                <input
                  type="text"
                  value={replyNote}
                  onChange={(e) => setReplyNote(e.target.value)}
                  placeholder="ကိုယ့်ကို မှာချင်တဲ့ စကားလေး (သို့) စားချင်တဲ့ မုန့်ရေးခဲ့ပါ..."
                  className="font-myanmar w-full rounded-2xl border border-rose-200/30 bg-black/40 px-4 py-3 text-xs text-white placeholder:text-rose-200/50 focus:border-amber-200 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#fb7185] to-[#fde68a] px-5 py-2.5 text-xs font-extrabold text-[#1c0610] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" /> {sending ? 'ပို့နေပါသည်... (Sending)' : 'မှာစကား ပို့လိုက်မယ် ♥'}
                </button>
              </form>
            ) : (
              <div className="mx-auto max-w-md rounded-2xl border border-rose-300/40 bg-rose-500/15 p-4 text-xs text-rose-50">
                <p className="font-bold text-amber-200">ချစ်လေးရဲ့ မှာစကား လက်ခံရရှိပါပြီ ♥</p>
                <p className="font-myanmar mt-1">“{savedReply}”</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
