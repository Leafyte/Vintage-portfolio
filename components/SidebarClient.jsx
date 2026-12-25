'use client';

import { useState, useEffect } from 'react';
import ThemeControls from '@/components/ThemeSoundControls';
import { playSwitchSound } from '@/lib/sound';
import {
  Compass, User, FolderGit2, BookOpen, GraduationCap,
  Wrench, Terminal, Newspaper, Award, Mail,
  PanelLeftClose, PanelLeftOpen,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero',         num: 'I',    label: 'Home',         sub: 'Overview',              icon: Compass },
  { id: 'about',        num: 'II',   label: 'About',        sub: 'Bio & Details',         icon: User },
  { id: 'projects',     num: 'III',  label: 'Projects',     sub: 'Featured Work',         icon: FolderGit2 },
  { id: 'research',     num: 'IV',   label: 'Research',     sub: 'ICIDTSM 2026 Paper',    icon: BookOpen },
  { id: 'skills',       num: 'V',    label: 'Skills',       sub: 'Technical Stack',       icon: Wrench },
  { id: 'experience',   num: 'VI',   label: 'Experience',   sub: 'Work & Education',      icon: GraduationCap },
  { id: 'activity',     num: 'VII',  label: 'Activity',     sub: 'GitHub & Q&A',          icon: Terminal },
  { id: 'blog',         num: 'VIII', label: 'Blog',         sub: 'Articles & Essays',     icon: Newspaper },
  { id: 'achievements', num: 'IX',   label: 'Achievements', sub: 'Awards & Honors',       icon: Award },
  { id: 'contact',      num: 'X',    label: 'Contact',      sub: 'Get in Touch',          icon: Mail },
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
      aria-label="Journal Table of Contents"
    >
      {/* Top Header / Folio Header */}
      <div>
        {isCollapsed ? (
          /* Collapsed Mini Header */
          <div className="pb-3 mb-3 border-b border-[var(--ink-rule)] text-center space-y-2">
            <button
              type="button"
              onClick={toggleCollapse}
              className="w-8 h-8 mx-auto border border-[var(--ink)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-all shadow-[1px_1px_0_var(--ink)] rounded-sm cursor-pointer"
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
          /* Expanded Full Header */
          <div className="pb-4 mb-3 border-b border-[var(--ink-rule)]">
            <div className="flex items-center justify-between">
              <span className="font-poster text-[0.72rem] tracking-[0.2em] uppercase text-[var(--vintage-teal)] font-bold">
                PORTFOLIO 2026
              </span>
              <button
                type="button"
                onClick={toggleCollapse}
                className="p-1 border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)] hover:text-[var(--ink)] hover:border-[var(--ink)] rounded-sm transition-all cursor-pointer"
                title="Collapse sidebar (Ctrl+B)"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose size={14} />
              </button>
            </div>
            <h2 className="font-serif text-lg font-bold text-[var(--ink)] tracking-tight mt-0.5">
              Karthik M.
            </h2>
            <p className="font-editorial-body text-[0.82rem] italic text-[var(--ink-light)] leading-tight">
              Engineering &amp; Research Portfolio
            </p>
          </div>
        )}

        {/* Navigation list */}
        <nav className="space-y-1 relative" aria-label="Table of Contents">
          {/* Vertical ruled guideline (only in expanded mode) */}
          {!isCollapsed && (
            <div
              className="absolute left-[23.5px] top-3 bottom-3 w-[1px] bg-[var(--ink-rule)] pointer-events-none"
              aria-hidden="true"
            />
          )}

          {NAV_ITEMS.map(({ id, num, label }, idx) => {
            const isActive = activeIdx === idx;

            if (isCollapsed) {
              /* Collapsed Mini Item: Just centered Roman numeral with hover tooltip */
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={playSwitchSound}
                  className={`w-9 h-9 mx-auto flex items-center justify-center font-mono text-[0.62rem] tracking-[-0.04em] leading-none rounded-full border transition-all ${
                    isActive
                      ? 'bg-[var(--vintage-teal)] text-white border-[var(--vintage-teal)] font-bold shadow-[2px_2px_0_var(--ink)] scale-110'
                      : 'bg-[var(--bg-card)] text-[var(--ink-faint)] border-[var(--ink-rule)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                  title={`${num}. ${label}`}
                >
                  {num}
                </a>
              );
            }

            /* Expanded Full Item */
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={playSwitchSound}
                className={`group flex items-center gap-2.5 px-2 py-1.5 text-xs border-l-2 transition-all duration-150 relative rounded-sm ${
                  isActive
                    ? 'text-[var(--ink)] font-semibold bg-[rgba(40,111,112,0.12)] border-[var(--vintage-teal)] shadow-sm'
                    : 'text-[var(--ink-light)] border-transparent hover:text-[var(--ink)] hover:bg-[rgba(37,45,53,0.04)]'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span
                  className={`w-7 h-7 flex-shrink-0 flex items-center justify-center font-mono text-[0.55rem] tracking-[-0.04em] leading-none rounded-full border transition-colors ${
                    isActive
                      ? 'bg-[var(--vintage-teal)] text-white border-[var(--vintage-teal)]'
                      : 'bg-[var(--bg-card)] text-[var(--ink-faint)] border-[var(--ink-rule)] group-hover:border-[var(--ink)] group-hover:text-[var(--ink)]'
                  }`}
                >
                  {num}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-poster text-[0.74rem] uppercase tracking-[0.08em] truncate">
                      {label}
                    </span>
                    {isActive && (
                      <span className="text-[var(--vintage-orange)] text-[0.75rem] font-bold">
                        ✦
                      </span>
                    )}
                  </div>
                </div>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Footer controls */}
      <div className="pt-3 border-t border-[var(--ink-rule)] space-y-2">
        {isCollapsed ? (
          /* Collapsed Mini Footer Controls */
          <div className="flex flex-col items-center gap-2">
            <ThemeControls compact={true} />
          </div>
        ) : (
          /* Expanded Full Footer Controls */
          <>
            <div className="flex items-center justify-between">
              <ThemeControls />
            </div>

            <div className="text-[0.65rem] font-editorial-body italic text-[var(--ink-faint)] text-center leading-tight">
              &ldquo;Drawn with ink &amp; logic&rdquo;
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
