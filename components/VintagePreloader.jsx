'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { playStampSound, playSwitchSound } from '@/lib/sound';

/**
 * Fast, Plain-English Portfolio Intro Preloader (~0.95s total)
 * Skippable immediately via click, Space, Enter, or Escape.
 */
export default function VintagePreloader() {
  const [phase, setPhase] = useState('active'); // 'active' | 'ready' | 'lifting' | 'done'
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Loading portfolio...');
  const soundPlayedRef = useRef(false);

  const completeIntro = useCallback(() => {
    if (phase === 'lifting' || phase === 'done') return;

    if (!soundPlayedRef.current) {
      playStampSound();
      soundPlayedRef.current = true;
    } else {
      playSwitchSound();
    }

    setPhase('lifting');
    setTimeout(() => {
      setPhase('done');
      try {
        sessionStorage.setItem('folio-preloader-seen', 'true');
        document.documentElement.classList.add('preloader-skipped');
      } catch (e) {}
    }, 320);
  }, [phase]);

  // Skip automatically on returning visits or reduced motion
  useEffect(() => {
    const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const forceReplay = urlParams?.get('intro') === '1' || urlParams?.get('replay') === '1';

    try {
      const alreadySeen = sessionStorage.getItem('folio-preloader-seen');
      if (alreadySeen && !forceReplay) {
        setPhase('done');
        document.documentElement.classList.add('preloader-skipped');
        return;
      }
    } catch (e) {}

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      document.documentElement.classList.add('preloader-skipped');
      return;
    }

    const handleReplay = () => {
      soundPlayedRef.current = false;
      setProgress(0);
      setStatusText('Loading portfolio...');
      setPhase('active');
      document.documentElement.classList.remove('preloader-skipped');
    };
    window.addEventListener('replay-folio-intro', handleReplay);

    return () => {
      window.removeEventListener('replay-folio-intro', handleReplay);
    };
  }, []);

  // Keyboard shortcuts to skip immediately
  useEffect(() => {
    if (phase === 'done') return;

    const handleKeyDown = (e) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        completeIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, completeIntro]);

  // Snappy progress (~550ms fill + 100ms hold + 320ms fade = < 1 second)
  useEffect(() => {
    if (phase !== 'active') return;

    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(100, current + 4);
      setProgress(current);

      if (current < 45) {
        setStatusText('Loading portfolio...');
      } else if (current < 85) {
        setStatusText('Preparing projects & visuals...');
      } else {
        setStatusText('Ready');
      }

      if (current >= 100) {
        clearInterval(interval);
        setPhase('ready');
        if (!soundPlayedRef.current) {
          playStampSound();
          soundPlayedRef.current = true;
        }

        setTimeout(() => {
          setPhase('lifting');
          setTimeout(() => {
            setPhase('done');
            try {
              sessionStorage.setItem('folio-preloader-seen', 'true');
              document.documentElement.classList.add('preloader-skipped');
            } catch (e) {}
          }, 320);
        }, 120);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [phase]);

  if (phase === 'done') return null;

  const isLifting = phase === 'lifting';

  return (
    <div
      id="vintage-preloader-root"
      role="dialog"
      aria-label="Loading Karthik M Portfolio"
      aria-modal="true"
      onClick={completeIntro}
      className={`fixed inset-0 z-[99999] flex items-center justify-center p-4 transition-all duration-300 ease-out ${
        isLifting
          ? 'opacity-0 scale-[1.02] pointer-events-none'
          : 'opacity-100 scale-100 cursor-pointer pointer-events-auto'
      }`}
    >
      <div className="w-full max-w-md rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] backdrop-blur-2xl shadow-2xl p-7 sm:p-9 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--glass-border)] bg-[var(--bg-card)]/70 font-poster text-[0.7rem] tracking-[0.2em] uppercase text-[var(--vintage-teal)] font-bold">
          <span>Portfolio 2026</span>
        </div>

        <div className="space-y-1">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--ink)] tracking-tight">
            Karthik M.
          </h1>
          <p className="text-sm text-[var(--ink-light)] font-sans">
            Computer Science Engineer &middot; Edge AI &middot; Systems
          </p>
        </div>

        {/* Smooth Progress Bar */}
        <div className="space-y-2 pt-1">
          <div className="w-full h-2 rounded-full bg-[var(--bg-card-alt)] overflow-hidden border border-[var(--glass-border)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--vintage-teal)] to-[var(--vintage-orange)] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-faint)]">
            <span>{statusText}</span>
            <span className="font-bold text-[var(--ink)]">{progress}%</span>
          </div>
        </div>

        <p className="text-[0.72rem] text-[var(--ink-faint)] font-sans">
          Click anywhere or press Space to skip
        </p>
      </div>
    </div>
  );
}
