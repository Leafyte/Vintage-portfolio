'use client';

import { useState, useEffect } from 'react';
import ThemeControls from '@/components/ThemeSoundControls';
import { playSwitchSound } from '@/lib/sound';
import {
  Compass,
  User,
  FolderGit2,
  BookOpen,
  Wrench,
  GraduationCap,
  Terminal,
  Newspaper,
  Award,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero',         num: '01', label: 'Home',         icon: Compass },
  { id: 'about',        num: '02', label: 'About',        icon: User },
  { id: 'projects',     num: '03', label: 'Projects',     icon: FolderGit2 },
  { id: 'research',     num: '04', label: 'Research',     icon: BookOpen },
  { id: 'skills',       num: '05', label: 'Skills',       icon: Wrench },
  { id: 'experience',   num: '06', label: 'Experience',   icon: GraduationCap },
  { id: 'activity',     num: '07', label: 'Activity',     icon: Terminal },
  { id: 'blog',         num: '08', label: 'Blog',         icon: Newspaper },
  { id: 'achievements', num: '09', label: 'Achievements', icon: Award },
  { id: 'contact',      num: '10', label: 'Contact',      icon: Mail },
];

export default function SidebarClient() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Restore saved collapse state from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-sidebar-collapsed');
      if (saved !== null) {
        setIsCollapsed(saved === 'true');
      }
    } catch (e) {}
  }, []);

  const toggleCollapse = () => {
    playSwitchSound();
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('portfolio-sidebar-collapsed', String(next));
      } catch (e) {}
      return next;
    });
  };

  // Keyboard shortcut: Cmd/Ctrl + B to toggle collapse
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleCollapse();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Track active section on scroll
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

  return (
    <aside
      className={`vintage-sidebar relative ${isCollapsed ? 'is-collapsed' : ''}`}
      aria-label="Portfolio Navigation"
    >
      {/* Top Header */}
      <div>
        {isCollapsed ? (
          <div className="pb-3 mb-3 border-b border-[var(--ink-rule)] text-center space-y-2">
            <button
              type="button"
              onClick={toggleCollapse}
              className="w-9 h-9 mx-auto border border-[var(--glass-border)] bg-[var(--bg-card)]/80 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all rounded-full shadow-sm cursor-pointer"
              title="Expand sidebar (Ctrl+B)"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen size={16} />
            </button>
            <div className="font-serif text-xs font-bold text-[var(--ink)] tracking-widest">
              K&bull;M
            </div>
          </div>
        ) : (
          <div className="pb-4 mb-4 border-b border-[var(--ink-rule)]">
            <div className="flex items-center justify-between">
              <span className="font-poster text-[0.72rem] tracking-[0.18em] uppercase text-[var(--vintage-teal)] font-bold">
                PORTFOLIO 2026
              </span>
              <button
                type="button"
                onClick={toggleCollapse}
                className="p-1.5 border border-[var(--glass-border)] bg-[var(--bg-card)]/80 text-[var(--ink-light)] hover:text-[var(--ink)] hover:border-[var(--ink)] rounded-full transition-all cursor-pointer"
                title="Collapse sidebar (Ctrl+B)"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose size={14} />
              </button>
            </div>
            <h2 className="font-serif text-lg font-bold text-[var(--ink)] tracking-tight mt-0.5">
              Karthik M.
            </h2>
            <p className="text-xs text-[var(--ink-light)] leading-snug">
              CS Engineer &amp; Edge AI
            </p>
          </div>
        )}

        {/* Navigation list */}
        <nav className="space-y-1 relative" aria-label="Sections">
          {NAV_ITEMS.map(({ id, num, label, icon: Icon }, idx) => {
            const isActive = activeIdx === idx;

            if (isCollapsed) {
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={playSwitchSound}
                  className={`w-9 h-9 mx-auto flex items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? 'bg-[var(--vintage-teal)] text-white border-[var(--vintage-teal)] shadow-sm scale-105'
                      : 'bg-[var(--bg-card)]/70 text-[var(--ink-light)] border-[var(--glass-border)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                  title={label}
                >
                  <Icon size={15} />
                </a>
              );
            }

            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={playSwitchSound}
                className={`group flex items-center gap-2.5 px-3 py-2 text-xs transition-all duration-150 relative rounded-xl ${
                  isActive
                    ? 'text-[var(--ink)] font-semibold bg-[rgba(40,111,112,0.14)] shadow-sm'
                    : 'text-[var(--ink-light)] hover:text-[var(--ink)] hover:bg-[rgba(37,45,53,0.06)]'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span
                  className={`w-6 h-6 flex items-center justify-center rounded-full border transition-colors ${
                    isActive
                      ? 'bg-[var(--vintage-teal)] text-white border-[var(--vintage-teal)]'
                      : 'bg-[var(--bg-card)]/75 text-[var(--ink-faint)] border-[var(--glass-border)] group-hover:border-[var(--ink)] group-hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon size={12} />
                </span>

                <div className="flex-1 min-w-0 flex items-center justify-between">
                  <span className="font-sans text-[0.82rem] truncate">
                    {label}
                  </span>
                  <span className="font-mono text-[0.62rem] text-[var(--ink-faint)]">
                    {num}
                  </span>
                </div>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Footer controls */}
      <div className="pt-3 border-t border-[var(--ink-rule)] space-y-2.5">
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2">
            <ThemeControls compact={true} />
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <ThemeControls />
            </div>

            <div className="text-[0.7rem] text-[var(--ink-faint)] text-center leading-tight">
              Built with care &amp; clarity
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
