'use client';

import { flushSync } from 'react-dom';
import { playSwitchSound } from '@/lib/sound';

let transitioning = false;

/**
 * Circular clip-path theme reveal originating from the clicked toggle button.
 * Uses the native View Transitions API when available for a crisp 60fps
 * expanding circle wipe (without cloning DOM nodes or losing canvas state),
 * with a CSS circular overlay fallback for unsupported browsers.
 */
export function toggleThemeWithCircle({ event, nextDark, onApply }) {
  if (typeof window === 'undefined' || transitioning) return;

  const commit = () => {
    flushSync(() => {
      onApply?.(nextDark);
    });
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    try {
      localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
    } catch {}
  };

  playSwitchSound();

  const reduceMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    commit();
    return;
  }

  // Compute exact circle origin from button center (works for mouse & keyboard)
  const targetEl = event?.currentTarget;
  const rect = targetEl?.getBoundingClientRect?.();
  const x = rect
    ? rect.left + rect.width / 2
    : event?.clientX || 48;
  const y = rect
    ? rect.top + rect.height / 2
    : event?.clientY || window.innerHeight - 48;

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // Primary path: native View Transitions API (true dual-theme circular clip reveal)
  if (typeof document.startViewTransition === 'function') {
    transitioning = true;
    const transition = document.startViewTransition(() => {
      commit();
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 950,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      transitioning = false;
    });
    return;
  }

  // Fallback for browsers without View Transitions API
  transitioning = true;
  const overlay = document.createElement('div');
  overlay.className = 'theme-clip-fallback';
  overlay.style.setProperty('--clip-x', `${x}px`);
  overlay.style.setProperty('--clip-y', `${y}px`);
  overlay.style.setProperty('--clip-r', `${endRadius}px`);
  overlay.style.backgroundColor = nextDark ? '#181E24' : '#E9DCC3';
  document.body.appendChild(overlay);

  setTimeout(() => {
    commit();
  }, 420);

  setTimeout(() => {
    overlay.remove();
    transitioning = false;
  }, 950);
}
