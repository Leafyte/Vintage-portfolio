'use client';

import { useState, useEffect, useRef } from 'react';
import { playSwitchSound } from '@/lib/sound';
import {
  Compass, User, FolderGit2, BookOpen, GraduationCap,
  Wrench, Terminal, Newspaper, Award, Mail,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero',         label: 'Prologue',   icon: Compass },
  { id: 'about',        label: 'Folio',      icon: User },
  { id: 'projects',     label: 'Apparatus',  icon: FolderGit2 },
  { id: 'research',     label: 'Treatise',   icon: BookOpen },
  { id: 'experience',   label: 'Chronicle',  icon: GraduationCap },
  { id: 'skills',       label: 'Craft',      icon: Wrench },
  { id: 'activity',     label: 'Ledger',     icon: Terminal },
  { id: 'blog',         label: 'Dispatches', icon: Newspaper },
  { id: 'achievements', label: 'Accolades',  icon: Award },
  { id: 'contact',      label: 'Post',       icon: Mail },
];

export default function MobileNav() {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const target = window.innerHeight * 0.35;
      let bestIdx = 0;
      let bestDist = Infinity;

      NAV_ITEMS.forEach(({ id }, idx) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - target);
        if (rect.top <= target + 80 && dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIdx(bestIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (itemRefs.current[activeIdx]) {
      itemRefs.current[activeIdx].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeIdx]);

  return (
    <nav className="vintage-mobile-nav" aria-label="Pocket Table of Contents">
      {NAV_ITEMS.map(({ id, label, icon: Icon }, idx) => {
        const isActive = activeIdx === idx;
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={playSwitchSound}
            ref={(el) => { itemRefs.current[idx] = el; }}
            className={`vintage-mobile-nav-item ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            aria-label={label}
          >
            <Icon size={16} strokeWidth={isActive ? 2.4 : 1.8} />
            <span className="mt-0.5">{label}</span>
          </a>
        );
      })}
    </nav>
  );
}
