'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

export interface RomanticMusicHandle {
  startMusic: () => void;
}

// Gentle romantic slow ballad arpeggio (Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7)
const ROMANTIC_NOTES = [
  349.23, 440.0, 523.25, 659.25,
  261.63, 329.63, 392.0, 493.88,
  293.66, 349.23, 440.0, 523.25,
  233.08, 293.66, 349.23, 440.0,
];

export const RomanticMusicPlayer = forwardRef<RomanticMusicHandle>(function RomanticMusicPlayer(_, ref) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const stopMusic = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlaying(false);
  };

  const startMusic = () => {
    if (ctxRef.current) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const playNote = () => {
      if (!ctxRef.current) return;
      const now = ctx.currentTime;
      const freq = ROMANTIC_NOTES[stepRef.current % ROMANTIC_NOTES.length];
      stepRef.current += 1;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0008, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0006, now + 1.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.1);
    };

    playNote();
    timerRef.current = setInterval(playNote, 760);
    setPlaying(true);
  };

  useImperativeHandle(ref, () => ({ startMusic }));
  useEffect(() => () => stopMusic(), []);

  return (
    <button
      type="button"
      onClick={() => (playing ? stopMusic() : startMusic())}
      aria-label={playing ? 'Mute romantic music' : 'Play romantic music'}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border border-rose-300/35 bg-[#1d0715]/90 px-4 py-2.5 text-xs font-medium text-rose-50 shadow-2xl backdrop-blur-xl transition hover:scale-105 hover:border-rose-300/70 active:scale-95"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full ${
          playing
            ? 'animate-spin-slow bg-gradient-to-tr from-[#f43f5e] via-[#fb7185] to-[#fde68a] text-[#1c0610]'
            : 'bg-white/10 text-rose-200'
        }`}
      >
        <Music className="h-3.5 w-3.5" />
      </span>
      <span className="font-myanmar hidden sm:inline">
        {playing ? 'အချစ်တေးသံ ဖွင့်ထားသည်' : 'တေးသံ ဖွင့်မည်'}
      </span>
      {playing ? <Volume2 className="h-4 w-4 text-rose-300" /> : <VolumeX className="h-4 w-4 text-rose-200/50" />}
    </button>
  );
});
