'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const [year, setYear] = useState('');
  const [badgeText, setBadgeText] = useState('Measuring folio weight…');

  useEffect(() => {
    setYear(String(new Date().getFullYear()));

    async function measureWeight() {
      const external = performance.getEntriesByType('resource').filter((entry) => {
        try {
          const url = new URL(entry.name);
          return url.protocol.startsWith('http') && url.origin !== location.origin;
        } catch {
          return false;
        }
      }).length;

      let bytes = 0;
      try {
        const pageUrl = location.href.split('#')[0];
        const res = await fetch(pageUrl);
        if (!res.ok) throw new Error('fetch failed');
        bytes = (await res.blob()).size;
      } catch {
        bytes = 0;
      }

      const parts = [];
      if (bytes > 0) parts.push(`${(bytes / 1024).toFixed(1)} KB footprint`);
      parts.push(`${external} external request${external === 1 ? '' : 's'}`);
      parts.push('0 trackers');
      if (external === 0) parts.push('air-gapped ready');

      setBadgeText(`Folio Telemetry: ${parts.join(' · ')}`);
    }

    if (document.readyState === 'complete') {
      measureWeight();
    } else {
      window.addEventListener('load', measureWeight, { once: true });
    }
  }, []);

  return (
    <footer className="mt-16 ragged-paper-sheet px-6 py-8 border-t-2 border-double border-[var(--ink)] text-center space-y-4">
      {/* Colophon & Imprint */}
      <div className="font-editorial-body text-base italic text-[var(--ink-light)]">
        &ldquo;Set in Felipa, Oswald, Plus Jakarta Sans, and Space Mono on Warm Parchment.&rdquo;
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-poster tracking-[0.16em] uppercase text-[var(--ink)]">
        <span>© {year || '2026'} KARTHIK M.</span>
        <span>&bull;</span>
        <span>ALL RIGHTS RESERVED</span>
        <span>&bull;</span>
        <span className="text-[var(--vintage-teal)] font-bold">MYSURU, KARNATAKA</span>
      </div>

      <div className="inline-block border border-[var(--ink-rule)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[0.68rem] text-[var(--ink-faint)]">
        {badgeText}
      </div>
    </footer>
  );
}
