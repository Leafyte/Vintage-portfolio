'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { playSwitchSound, isSoundEnabled, setSoundEnabled } from '@/lib/sound';

export default function ThemeControls({ compact = false }) {
  const [isDark, setIsDark] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('portfolio-theme');
    const dark = savedTheme ? savedTheme === 'dark' : false;
    setIsDark(dark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    setSoundOn(isSoundEnabled());

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.dataset.theme === 'dark');
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
    playSwitchSound();
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playSwitchSound();
  }

  if (!mounted) {
    return (
      <div className={`flex items-center ${compact ? 'flex-col' : ''} gap-1.5`}>
        <div className={`skeleton-shimmer ${compact ? 'w-8 h-8' : 'w-24 h-8'} rounded-full`} />
      </div>
    );
  }

  return (
    <div className={`flex items-center ${compact ? 'flex-col' : ''} gap-1.5`}>
      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        className={`flex items-center justify-center gap-1.5 ${
          compact ? 'w-8 h-8 p-0' : 'px-3 py-1.5'
        } text-[0.72rem] font-sans font-medium border border-[var(--glass-border)] bg-[var(--bg-card)]/85 text-[var(--ink)] rounded-full hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all shadow-sm cursor-pointer`}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? (
          <>
            <Sun size={13} className="text-[var(--vintage-gold)]" />
            {!compact && <span>Light</span>}
          </>
        ) : (
          <>
            <Moon size={13} className="text-[var(--vintage-teal)]" />
            {!compact && <span>Dark</span>}
          </>
        )}
      </button>

      {/* Sound Effects Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        className={`${compact ? 'w-8 h-8 p-0' : 'w-8 h-8'} flex items-center justify-center border rounded-full transition-all shadow-sm cursor-pointer ${
          soundOn
            ? 'border-[var(--glass-border)] bg-[var(--bg-card)]/85 text-[var(--vintage-teal)] hover:border-[var(--ink)]'
            : 'border-[var(--glass-border)] bg-[var(--bg-card-alt)]/70 text-[var(--ink-faint)]'
        }`}
        aria-label={soundOn ? 'Mute Sound Effects' : 'Enable Sound Effects'}
        title={soundOn ? 'Sound: On' : 'Sound: Off'}
      >
        {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
      </button>

      {/* Replay Intro */}
      <button
        type="button"
        onClick={() => {
          playSwitchSound();
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('replay-folio-intro'));
          }
        }}
        className="w-8 h-8 flex items-center justify-center border border-[var(--glass-border)] bg-[var(--bg-card)]/85 text-[var(--ink-light)] hover:text-[var(--vintage-orange)] hover:border-[var(--ink)] rounded-full transition-all shadow-sm cursor-pointer"
        aria-label="Replay Intro"
        title="Replay Intro"
      >
        <RotateCcw size={12} />
      </button>
    </div>
  );
}
