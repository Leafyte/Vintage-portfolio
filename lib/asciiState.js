'use client';

// Lightweight shared state for ASCII Background configuration
export const SCENES = [
  { id: 'ruins', label: 'Ruins', icon: '🏛', image: '/images/vintage/classical_ruins.jpg' },
  { id: 'aurora', label: 'Aurora', icon: '❄', image: '/images/vintage/aurora_cabin_ascii.png' },
  { id: 'mosaic', label: 'Mosaic', icon: '✦', image: '/images/vintage/classical_ruins_ascii.jpg' },
];

export const STYLES = [
  { id: 'mosaic', label: 'Mosaic', icon: '▣' },
  { id: 'stipple', label: 'Dots', icon: '◉' },
  { id: 'ascii', label: 'ASCII', icon: '🔤' },
];

let state = {
  scene: 'ruins',
  style: 'mosaic',
  opacity: 0.28,
};

const listeners = new Set();

export function getAsciiConfig() {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('portfolio-ascii-config');
      if (saved) {
        state = { ...state, ...JSON.parse(saved) };
      }
    } catch (e) {}
  }
  return state;
}

export function updateAsciiConfig(partial) {
  state = { ...state, ...partial };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('portfolio-ascii-config', JSON.stringify(state));
    } catch (e) {}
  }
  listeners.forEach((fn) => fn(state));
}

export function subscribeAsciiConfig(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

