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
        <div className={`${compact ? 'w-8 h-8' : 'w-20 h-7'} border border-[var(--ink-rule)] bg-[var(--bg-card)] rounded-sm`} />
      </div>
    );
  }

  return (
    <div className={`flex items-center ${compact ? 'flex-col' : ''} gap-1.5`}>
      {/* Lighting / Folio Mode Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        className={`flex items-center justify-center gap-1.5 ${
          compact ? 'w-8 h-8 p-0' : 'px-2 py-1'
        } text-[0.7rem] font-poster uppercase tracking-[0.12em] border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink)] rounded-sm hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all shadow-[1px_1px_0_var(--ink)]`}
        aria-label={isDark ? 'Switch to Daylight Folio' : 'Switch to Midnight Study'}
        title={isDark ? 'Switch to Daylight Folio' : 'Switch to Midnight Study'}
      >
        {isDark ? (
          <>
            <Sun size={13} className="text-[var(--vintage-gold)]" />
            {!compact && <span>Daylight</span>}
          </>
        ) : (
          <>
            <Moon size={13} className="text-[var(--vintage-teal)]" />
            {!compact && <span>Nightfall</span>}
          </>
        )}
      </button>

      {/* Audio FX Tactile Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        className={`${compact ? 'w-8 h-8 p-0' : 'p-1.5'} flex items-center justify-center border rounded-sm transition-all shadow-[1px_1px_0_var(--ink)] ${
          soundOn
            ? 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--vintage-teal)] hover:border-[var(--ink)]'
            : 'border-[var(--ink-rule)] bg-[var(--bg-card-alt)] text-[var(--ink-faint)]'
        }`}
        aria-label={soundOn ? 'Mute Mechanical Audio FX' : 'Enable Mechanical Audio FX'}
        title={soundOn ? 'Tactile Sound: Enabled' : 'Tactile Sound: Muted'}
      >
        {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
      </button>

      {/* Replay Folio Prologue Intro */}
      <button
        type="button"
        onClick={() => {
          playSwitchSound();
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('replay-folio-intro'));
          }
        }}
        className={`${compact ? 'w-8 h-8 p-0' : 'p-1.5'} flex items-center justify-center border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)] hover:text-[var(--vintage-orange)] hover:border-[var(--ink)] rounded-sm transition-all shadow-[1px_1px_0_var(--ink)]`}
        aria-label="Replay Folio Opening Ceremony"
        title="Replay Folio Opening Ceremony"
      >
        <RotateCcw size={12} />
      </button>
    </div>
  );
}
