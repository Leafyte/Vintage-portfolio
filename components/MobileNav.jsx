'use client';

import { useState, useEffect, useRef } from 'react';
import { playSwitchSound } from '@/lib/sound';
import { toggleThemeWithCircle } from '@/lib/theme';
import {
  Compass, User, FolderGit2, BookOpen, GraduationCap,
  Wrench, Terminal, Newspaper, Award, Mail, Sun, Moon,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero',         label: 'Home',         icon: Compass },
  { id: 'about',        label: 'About',        icon: User },
  { id: 'projects',     label: 'Projects',     icon: FolderGit2 },
  { id: 'research',     label: 'Research',     icon: BookOpen },
  { id: 'skills',       label: 'Skills',       icon: Wrench },
  { id: 'experience',   label: 'Experience',   icon: GraduationCap },
  { id: 'activity',     label: 'Activity',     icon: Terminal },
  { id: 'blog',         label: 'Blog',         icon: Newspaper },
  { id: 'achievements', label: 'Awards',       icon: Award },
  { id: 'contact',      label: 'Contact',      icon: Mail },
];

export default function MobileNav() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const itemRefs = useRef([]);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.dataset.theme === 'dark');
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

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
      <button
        type="button"
        onClick={(e) =>
          toggleThemeWithCircle({
            event: e,
            nextDark: !isDark,
            onApply: (dark) => setIsDark(dark),
          })
        }
        className="vintage-mobile-nav-item border-r border-[var(--ink-rule)] cursor-pointer bg-transparent"
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        <span className="mt-0.5">{isDark ? 'Light' : 'Dark'}</span>
      </button>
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
