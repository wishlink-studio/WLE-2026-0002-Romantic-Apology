'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import { APOLOGY_CONFIG } from '@/config/apology.config';
import { RomanticCanvas } from '@/components/RomanticCanvas';
import { ApologyEnvelope } from '@/components/ApologyEnvelope';
import { PromiseFlipCards } from '@/components/PromiseFlipCards';
import { RomanticGallery } from '@/components/RomanticGallery';
import { DateCoupons } from '@/components/DateCoupons';
import { ForgiveMeCard } from '@/components/ForgiveMeCard';
import { RomanticMusicPlayer, RomanticMusicHandle } from '@/components/RomanticMusicPlayer';
import { sendTelegramAlert } from '@/lib/notify';

gsap.registerPlugin(ScrollTrigger);

export default function RomanticApologyPage() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const musicRef = useRef<RomanticMusicHandle>(null);
  const letterRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    if (!envelopeOpen || !letterRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.apology-line', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: letterRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, letterRef);
    return () => ctx.revert();
  }, [envelopeOpen]);

  const handleOpen = () => {
    setEnvelopeOpen(true);
    musicRef.current?.startMusic();
    void sendTelegramAlert({
      eventType: 'envelope_opened',
      title: '💌 Apology Letter Opened',
      details: {
        Recipient: `${APOLOGY_CONFIG.girlfriendNameMy} (${APOLOGY_CONFIG.girlfriendNameEn})`,
        Status: 'She just opened your heart wax-seal envelope!',
      },
    });
  };

  const burstHearts = () => {
    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#fde68a', '#ffffff'];
    confetti({ particleCount: 75, spread: 80, origin: { y: 0.55 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 45, angle: 65, spread: 60, origin: { x: 0.12, y: 0.65 }, colors });
      confetti({ particleCount: 45, angle: 115, spread: 60, origin: { x: 0.88, y: 0.65 }, colors });
    }, 220);
  };

  return (
    <div className="relative min-h-screen overflow-hidden pb-28">
      <RomanticCanvas />

      {/* Top Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed left-0 right-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-[#e11d48] via-[#fb7185] to-[#fde68a] shadow-[0_0_12px_rgba(251,113,133,0.9)]"
      />

      <ApologyEnvelope isOpen={envelopeOpen} onOpen={handleOpen} />
      <RomanticMusicPlayer ref={musicRef} />

      {/* Quick Section Nav Pill */}
      {envelopeOpen && (
        <motion.nav
          initial={{ y: -36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          aria-label="Apology sections"
          className="sticky top-3 z-30 mx-auto mt-3 flex w-fit max-w-[94vw] items-center gap-1 overflow-x-auto rounded-full border border-rose-300/25 bg-[#1b0614]/85 px-2.5 py-1.5 text-[11px] font-semibold text-rose-100 shadow-2xl backdrop-blur-xl"
        >
          {[
            { href: '#hero', label: 'Sorry ♥' },
            { href: '#letter', label: 'Letter' },
            { href: '#promises', label: 'Promises' },
            { href: '#memories', label: 'Memories' },
            { href: '#coupons', label: 'Treats' },
            { href: '#forgive', label: 'Forgive Me?' },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="whitespace-nowrap rounded-full px-3 py-1 transition hover:bg-rose-500/25 hover:text-amber-100"
            >
              {nav.label}
            </a>
          ))}
        </motion.nav>
      )}

      <main className="relative z-10 mx-auto max-w-md space-y-9 px-4 pt-6 sm:max-w-2xl sm:px-6 sm:pt-9">
        {/* 1. ROMANTIC CANDLELIT ROSES HERO */}
        <motion.section
          id="hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rose-glass relative overflow-hidden rounded-[2.4rem] px-5 pb-9 pt-8 text-center sm:px-10 sm:pb-12 sm:pt-10"
        >
          <div className="shimmer-sweep pointer-events-none absolute inset-0" />

          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/35 bg-rose-500/15 px-4 py-1 text-[10px] font-bold tracking-[0.25em] text-rose-200 uppercase">
            <Sparkles className="h-3 w-3 text-amber-200" />
            {APOLOGY_CONFIG.hero.eyebrowEn}
          </span>

          {/* Real Romantic Roses Editorial Portrait */}
          <div className="relative mx-auto mt-6 w-56 sm:w-64">
            <span className="animate-spin-slow pointer-events-none absolute -inset-3 rounded-[2.4rem] border border-dashed border-rose-300/45" />
            <span className="pointer-events-none absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-[#e11d48] via-[#fb7185] to-[#fde68a] opacity-25 blur-xl" />

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border-2 border-rose-200/70 shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={APOLOGY_CONFIG.heroImageUrl}
                alt="Luxury Red and Pink Roses"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#190512] via-transparent to-transparent opacity-75" />
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <p className="font-editorial text-2xl font-bold italic text-rose-50 drop-shadow">
                  For {APOLOGY_CONFIG.girlfriendNameEn}
                </p>
              </div>
            </motion.div>

            {/* Floating Heartbeat Badge */}
            <div className="absolute -right-4 -top-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-200/60 bg-[#27091b]/90 shadow-xl">
              <Heart className="animate-heartbeat h-6 w-6 fill-rose-400 text-rose-400" />
            </div>
          </div>

          <h1 className="font-myanmar mt-7 text-2xl font-extrabold text-romantic-gold sm:text-4xl">
            {APOLOGY_CONFIG.hero.headlineMy}
          </h1>
          <p className="font-editorial mt-1 text-lg italic text-amber-100/90">
            {APOLOGY_CONFIG.hero.subheadEn}
          </p>
          <p className="font-myanmar mx-auto mt-3 max-w-md text-xs leading-relaxed text-rose-100/85 sm:text-sm">
            {APOLOGY_CONFIG.hero.introLineMy}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={burstHearts}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f43f5e] via-[#fb7185] to-[#fde68a] px-6 py-3 text-xs font-extrabold text-[#1c0610] shadow-xl shadow-rose-500/30 transition hover:scale-105 active:scale-95"
            >
              <Heart className="h-4 w-4 fill-[#1c0610]" />
              {APOLOGY_CONFIG.hero.heartBtnMy}
            </button>
          </div>

          <a
            href="#letter"
            className="mt-6 inline-flex items-center gap-1 text-[11px] text-rose-200/65 transition hover:text-amber-200"
          >
            <span>Read my letter to you</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </motion.section>

        {/* 2. SINCERE HEARTFELT APOLOGY LETTER */}
        <section id="letter" ref={letterRef} className="rose-glass rounded-[2.2rem] px-6 py-8 sm:px-9 sm:py-10">
          <div className="text-center">
            <span className="font-editorial text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
              {APOLOGY_CONFIG.letter.eyebrowEn}
            </span>
            <h2 className="font-myanmar mt-1.5 text-xl font-bold text-romantic-gold sm:text-2xl">
              {APOLOGY_CONFIG.letter.titleMy}
            </h2>
          </div>

          <div className="mt-6 space-y-4 rounded-2xl border border-rose-200/20 bg-black/30 p-5 sm:p-7">
            <p className="apology-line font-myanmar text-sm font-bold text-amber-200">
              {APOLOGY_CONFIG.letter.salutationMy}
            </p>
            {APOLOGY_CONFIG.letter.paragraphsMy.map((p, idx) => (
              <p
                key={idx}
                className="apology-line font-myanmar text-xs leading-loose text-rose-50/90 sm:text-sm"
              >
                {p}
              </p>
            ))}
            <div className="apology-line border-t border-rose-200/15 pt-4 text-right">
              <p className="font-myanmar text-xs text-rose-200/75">{APOLOGY_CONFIG.letter.closingMy}</p>
              <p className="font-editorial mt-1 text-base italic font-semibold text-rose-300">
                {APOLOGY_CONFIG.letter.signatureEn}
              </p>
            </div>
          </div>
        </section>

        {/* 3. 6 INTERACTIVE 3D FLIP PROMISE CARDS */}
        <div id="promises">
          <PromiseFlipCards />
        </div>

        {/* 4. REAL ROMANTIC PHOTO POLAROID GALLERY */}
        <div id="memories">
          <RomanticGallery />
        </div>

        {/* 5. INTERACTIVE PEACE-OFFERING DATE COUPONS */}
        <div id="coupons">
          <DateCoupons />
        </div>

        {/* 6. PLAYFUL "WILL YOU FORGIVE ME?" FINALE */}
        <div id="forgive">
          <ForgiveMeCard />
        </div>

        {/* FOOTER */}
        <footer className="pb-6 pt-2 text-center text-xs text-rose-200/60">
          <div className="inline-flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
            <span>by</span>
            <strong className="text-amber-100">WishLink Events</strong>
            <span>• WishLink Studio</span>
          </div>
          {APOLOGY_CONFIG.isShowcaseDemo && (
            <p className="font-myanmar mt-1 text-[10px] text-rose-200/45">
              {APOLOGY_CONFIG.showcaseNoticeMy}
            </p>
          )}
        </footer>
      </main>
    </div>
  );
}
