'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const [year, setYear] = useState('2026');

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="mt-14">
      <div className="journal-card px-6 py-7 text-center space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-sans font-semibold tracking-wider uppercase text-[var(--ink)]">
          <span>&copy; {year} Karthik M.</span>
          <span className="text-[var(--ink-faint)]">&middot;</span>
          <span className="text-[var(--vintage-teal)]">Mysuru, Karnataka</span>
        </div>
        <p className="text-xs text-[var(--ink-faint)]">
          Built with Next.js, Tailwind CSS, and Liquid Glass WebGL.
        </p>
      </div>
    </footer>
  );
}
