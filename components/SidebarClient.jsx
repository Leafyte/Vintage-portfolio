'use client';

import { useState, useEffect } from 'react';
import ThemeControls from '@/components/ThemeSoundControls';
import { playSwitchSound } from '@/lib/sound';
import {
  Compass, User, FolderGit2, BookOpen, GraduationCap,
  Wrench, Terminal, Newspaper, Award, Mail,
  PanelLeftClose, PanelLeftOpen, ChevronLeft, ChevronRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero',         num: 'I',    label: 'Prologue',      sub: 'Landing & Focus',       icon: Compass },
  { id: 'about',        num: 'II',   label: 'Journal Folio', sub: 'Story & Coordinates',   icon: User },
  { id: 'projects',     num: 'III',  label: 'Apparatus',     sub: 'Selected Works',        icon: FolderGit2 },
  { id: 'research',     num: 'IV',   label: 'Treatise',      sub: 'ICIDTSM 2026 Paper',    icon: BookOpen },
  { id: 'experience',   num: 'V',    label: 'Chronology',    sub: 'Practice & Academics',  icon: GraduationCap },
  { id: 'skills',       num: 'VI',   label: 'Compendium',    sub: 'Technical Disciplines', icon: Wrench },
  { id: 'activity',     num: 'VII',  label: 'Field Ledger',  sub: 'Ledger & Archival Q&A', icon: Terminal },
  { id: 'blog',         num: 'VIII', label: 'Dispatches',    sub: 'Essays & Observations', icon: Newspaper },
  { id: 'achievements', num: 'IX',   label: 'Accolades',     sub: 'National & Academic',   icon: Award },
  { id: 'contact',      num: 'X',    label: 'Post & Wire',   sub: 'Open Correspondence',   icon: Mail },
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
      {/* Edge Flap Toggle Button on Border */}
      <button
        type="button"
        onClick={toggleCollapse}
        className="absolute -right-3.5 top-16 w-7 h-7 bg-[var(--bg-card)] border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--ink)] rounded-full flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-all z-50 cursor-pointer"
        aria-label={isCollapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
        title={isCollapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Top Header / Folio Header */}
      <div>
        {isCollapsed ? (
          /* Collapsed Mini Header */
          <div className="pb-3 mb-3 border-b border-[var(--ink-rule)] text-center space-y-2">
            <button
              type="button"
              onClick={toggleCollapse}
              className="w-8 h-8 mx-auto border border-[var(--ink)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-all shadow-[1px_1px_0_var(--ink)] rounded-sm"
              title="Expand sidebar"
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
                FOLIO MMXXVI
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[0.68rem] text-[var(--ink-faint)] tracking-widest">
                  N° 127
                </span>
                <button
                  type="button"
                  onClick={toggleCollapse}
                  className="p-1 border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)] hover:text-[var(--ink)] hover:border-[var(--ink)] rounded-sm transition-all ml-1"
                  title="Collapse sidebar (Ctrl+B)"
                  aria-label="Collapse sidebar"
                >
                  <PanelLeftClose size={13} />
                </button>
              </div>
            </div>
            <h2 className="font-serif text-lg font-bold text-[var(--ink)] tracking-tight mt-0.5">
              Karthik M.
            </h2>
            <p className="font-editorial-body text-[0.82rem] italic text-[var(--ink-light)] leading-tight">
              Field Journal &amp; Technical Portfolio
            </p>
          </div>
        )}

        {/* Navigation list */}
        <nav className="space-y-1 relative" aria-label="Table of Contents">
          {/* Vertical ruled guideline (only in expanded mode) */}
          {!isCollapsed && (
            <div
              className="absolute left-[13px] top-2 bottom-2 w-[1px] bg-[var(--ink-rule)] pointer-events-none"
              aria-hidden="true"
            />
          )}

          {NAV_ITEMS.map(({ id, num, label, icon: Icon }, idx) => {
            const isActive = activeIdx === idx;

            if (isCollapsed) {
              /* Collapsed Mini Item: Just centered Roman numeral with hover tooltip */
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={playSwitchSound}
                  className={`w-9 h-9 mx-auto flex items-center justify-center font-mono text-[0.68rem] rounded-full border transition-all ${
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
                className={`group flex items-center gap-2.5 px-2 py-1.5 text-xs transition-all duration-150 relative rounded-sm ${
                  isActive
                    ? 'text-[var(--ink)] font-semibold bg-[rgba(40,111,112,0.12)] border-l-2 border-[var(--vintage-teal)] shadow-sm'
                    : 'text-[var(--ink-light)] hover:text-[var(--ink)] hover:bg-[rgba(37,45,53,0.04)]'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span
                  className={`w-5 h-5 flex items-center justify-center font-mono text-[0.62rem] rounded-full border transition-colors ${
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

      {/* Footer controls & geographic coordinates */}
      <div className="pt-3 border-t border-[var(--ink-rule)] space-y-2.5">
        {isCollapsed ? (
          /* Collapsed Mini Footer Controls */
          <div className="flex flex-col items-center gap-2">
            <ThemeControls />
          </div>
        ) : (
          /* Expanded Full Footer Controls */
          <>
            <div className="flex items-center justify-between">
              <ThemeControls />
              <div className="text-right">
                <span className="block font-mono text-[0.62rem] text-[var(--ink-faint)]">
                  MYSURU · IN
                </span>
                <span className="block font-mono text-[0.58rem] text-[var(--ink-faint)]">
                  12.305° N 76.655° E
                </span>
              </div>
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
