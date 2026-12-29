'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { playSwitchSound, isSoundEnabled, setSoundEnabled } from '@/lib/sound';
import { toggleThemeWithCircle } from '@/lib/theme';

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

  function toggleTheme(event) {
    const nextDark = !isDark;
    toggleThemeWithCircle({
      event,
      nextDark,
      onApply: (dark) => setIsDark(dark),
    });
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
      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        className={`flex items-center justify-center gap-1.5 ${
          compact ? 'w-8 h-8 p-0' : 'px-2 py-1'
        } text-[0.7rem] font-poster uppercase tracking-[0.12em] border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink)] rounded-sm hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all shadow-[1px_1px_0_var(--ink)]`}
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

      {/* Sound Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        className={`${compact ? 'w-8 h-8 p-0' : 'p-1.5'} flex items-center justify-center border rounded-sm transition-all shadow-[1px_1px_0_var(--ink)] ${
          soundOn
            ? 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--vintage-teal)] hover:border-[var(--ink)]'
            : 'border-[var(--ink-rule)] bg-[var(--bg-card-alt)] text-[var(--ink-faint)]'
        }`}
        aria-label={soundOn ? 'Mute Sound' : 'Enable Sound'}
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
        className={`${compact ? 'w-8 h-8 p-0' : 'p-1.5'} flex items-center justify-center border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)] hover:text-[var(--vintage-orange)] hover:border-[var(--ink)] rounded-sm transition-all shadow-[1px_1px_0_var(--ink)]`}
        aria-label="Replay Intro"
        title="Replay Intro"
      >
        <RotateCcw size={12} />
      </button>
    </div>
  );
}
