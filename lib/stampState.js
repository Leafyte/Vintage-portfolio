'use client';

export const STAMP_TYPES = [
  { id: 'verified', label: 'VERIFIED', text: 'VERIFIED MMXXVI', sub: 'MYSURU LABS', color: 'var(--vintage-terracotta)' },
  { id: 'expedition', label: 'EXPEDITION', text: 'ARCHIVAL FOLIO', sub: 'FIELD EXAM', color: 'var(--vintage-teal)' },
  { id: 'apparatus', label: 'APPARATUS', text: 'OFFLINE EDGE AI', sub: 'AIR-GAPPED', color: 'var(--vintage-orange)' },
];

let state = {
  isStampMode: false,
  selectedStamp: STAMP_TYPES[0],
  stamps: [],
};

const listeners = new Set();

export function getStampState() {
  return state;
}

export function updateStampState(partial) {
  state = { ...state, ...partial };
  listeners.forEach((fn) => fn(state));
}

export function subscribeStampState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

