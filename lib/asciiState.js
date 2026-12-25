'use client';

// Locked to Vivid Mosaic background for consistent visual aesthetic and fast single-image load
export const SCENES = [
  { id: 'mosaic', label: 'Mosaic', icon: '✦', image: '/images/vintage/classical_ruins_ascii.webp' },
];

export const STYLES = [
  { id: 'mosaic', label: 'Mosaic', icon: '▣' },
];

const FIXED_STATE = {
  scene: 'mosaic',
  style: 'mosaic',
  opacity: 0.44,
};

export function getAsciiConfig() {
  return FIXED_STATE;
}

export function updateAsciiConfig() {
  return FIXED_STATE;
}

export function subscribeAsciiConfig() {
  return () => {};
}
