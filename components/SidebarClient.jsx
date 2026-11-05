'use client';

import { useState, useEffect } from 'react';
import ThemeControls from '@/components/ThemeSoundControls';
import { playSwitchSound } from '@/lib/sound';
import { SCENES, STYLES, getAsciiConfig, updateAsciiConfig, subscribeAsciiConfig } from '@/lib/asciiState';
import { getStampState, updateStampState, subscribeStampState, STAMP_TYPES } from '@/lib/stampState';
import {
  Compass, User, FolderGit2, BookOpen, GraduationCap,
  Wrench, Terminal, Newspaper, Award, Mail,
  PanelLeftClose, PanelLeftOpen,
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
  const [asciiConfig, setAsciiConfig] = useState(getAsciiConfig);
  const [stampData, setStampData] = useState(getStampState);

  // Restore saved collapse state from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-sidebar-collapsed');
      if (saved !== null) {
        setIsCollapsed(saved === 'true');
      }
    } catch (e) {}
  }, []);

  // Subscribe to ASCII canvas configuration changes
  useEffect(() => {
    setAsciiConfig(getAsciiConfig());
    const unsub = subscribeAsciiConfig((newConfig) => {
      setAsciiConfig({ ...newConfig });
    });
    return unsub;
  }, []);

  // Subscribe to Stamp state changes
  useEffect(() => {
    setStampData(getStampState());
    const unsub = subscribeStampState((next) => {
      setStampData({ ...next });
    });
    return unsub;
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
                FOLIO MMXXVI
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

          {NAV_ITEMS.map(({ id, num, label }, idx) => {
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

        {/* Tactile Sidebar Controls: ASCII Canvas & Folio Stamper */}
        {!isCollapsed ? (
          <div className="mt-3 pt-2.5 border-t border-[var(--ink-rule)] space-y-3">
            {/* 1. ASCII Canvas Background Controller */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-poster text-[0.65rem] tracking-[0.16em] uppercase text-[var(--vintage-teal)] font-bold flex items-center gap-1">
                  <span>🎛</span>
                  <span>CANVAS APPARATUS</span>
                </span>
                <span className="font-mono text-[0.58rem] text-[var(--ink-faint)]">
                  {Math.round(asciiConfig.opacity * 100)}%
                </span>
              </div>

              {/* Scene Selector */}
              <div className="grid grid-cols-3 gap-1">
                {SCENES.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      updateAsciiConfig({ scene: scene.id });
                    }}
                    className={`py-0.5 px-1 border text-center transition-all ${
                      asciiConfig.scene === scene.id
                        ? 'border-[var(--ink)] bg-[var(--vintage-teal)] text-white font-bold shadow-[1px_1px_0_var(--ink)]'
                        : 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)] hover:text-[var(--ink)] hover:border-[var(--ink)]'
                    }`}
                    title={`Select ${scene.label} scene`}
                  >
                    <span className="block text-[0.7rem] leading-none">{scene.icon}</span>
                    <span className="font-poster text-[0.55rem] uppercase tracking-wider block mt-0.5 truncate">
                      {scene.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Style Selector */}
              <div className="grid grid-cols-3 gap-1">
                {STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      updateAsciiConfig({ style: style.id });
                    }}
                    className={`py-0.5 px-1 border text-center transition-all ${
                      asciiConfig.style === style.id
                        ? 'border-[var(--ink)] bg-[var(--vintage-orange)] text-white font-bold shadow-[1px_1px_0_var(--ink)]'
                        : 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)] hover:text-[var(--ink)] hover:border-[var(--ink)]'
                    }`}
                    title={`Render as ${style.label}`}
                  >
                    <span className="font-poster text-[0.55rem] uppercase tracking-wider">
                      {style.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Luminescence Level */}
              <div className="flex items-center justify-between gap-1">
                {[
                  { label: 'Subtle', val: 0.18 },
                  { label: 'Medium', val: 0.28 },
                  { label: 'Vivid', val: 0.44 },
                ].map((lvl) => (
                  <button
                    key={lvl.label}
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      updateAsciiConfig({ opacity: lvl.val });
                    }}
                    className={`flex-1 py-0.5 text-[0.55rem] font-mono border transition-all ${
                      Math.abs(asciiConfig.opacity - lvl.val) < 0.05
                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-surface)] font-bold'
                        : 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-faint)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Folio Wax Seal & Stamper Tool (Moved to Sidebar) */}
            <div className="pt-2 border-t border-[var(--ink-rule)] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-poster text-[0.65rem] tracking-[0.16em] uppercase text-[var(--vintage-terracotta)] font-bold flex items-center gap-1">
                  <span>🏮</span>
                  <span>FOLIO STAMPER</span>
                </span>
                {stampData.stamps.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      updateStampState({ stamps: [] });
                    }}
                    className="text-[0.55rem] font-mono text-[var(--ink-faint)] hover:text-red-600 underline"
                    title="Clear all stamps from folio"
                  >
                    Clear ({stampData.stamps.length})
                  </button>
                )}
              </div>

              {/* Main Stamp Mode Toggle Button */}
              <button
                type="button"
                onClick={() => {
                  playSwitchSound();
                  updateStampState({ isStampMode: !stampData.isStampMode });
                }}
                className={`w-full py-1 px-2 border text-[0.62rem] font-poster uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-[1px_1px_0_var(--ink)] ${
                  stampData.isStampMode
                    ? 'border-[var(--ink)] bg-[var(--vintage-terracotta)] text-white font-bold'
                    : 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink)] hover:border-[var(--ink)]'
                }`}
                title={stampData.isStampMode ? 'Stamping active: Click anywhere on folio to place seal' : 'Activate Folio Stamper'}
              >
                <span>{stampData.isStampMode ? '● STAMPING ACTIVE' : '○ ACTIVATE STAMP'}</span>
              </button>

              {/* Seal Selection Chips */}
              <div className="grid grid-cols-3 gap-1">
                {STAMP_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      playSwitchSound();
                      updateStampState({ selectedStamp: t, isStampMode: true });
                    }}
                    className={`py-0.5 px-1 border text-center text-[0.55rem] font-mono uppercase tracking-wider transition-all truncate ${
                      stampData.selectedStamp.id === t.id
                        ? 'border-[var(--ink)] bg-[var(--bg-surface)] text-[var(--ink)] font-bold shadow-[1px_1px_0_var(--ink)]'
                        : 'border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-faint)] hover:text-[var(--ink)]'
                    }`}
                    style={{ color: stampData.selectedStamp.id === t.id ? t.color : undefined }}
                    title={t.text}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Collapsed Mini Controls Stack */
          <div className="mt-3 pt-3 border-t border-[var(--ink-rule)] space-y-2 text-center">
            {/* Canvas Scene Cycle */}
            <button
              type="button"
              onClick={() => {
                playSwitchSound();
                const nextIdx = (SCENES.findIndex((s) => s.id === asciiConfig.scene) + 1) % SCENES.length;
                updateAsciiConfig({ scene: SCENES[nextIdx].id });
              }}
              className="w-8 h-8 mx-auto border border-[var(--ink)] bg-[var(--bg-card)] flex items-center justify-center text-xs shadow-[1px_1px_0_var(--ink)] rounded-sm hover:scale-105 transition-transform cursor-pointer"
              title={`Canvas: ${asciiConfig.scene} (Click to cycle)`}
            >
              {SCENES.find((s) => s.id === asciiConfig.scene)?.icon || '🏛'}
            </button>

            {/* Stamper Toggle */}
            <button
              type="button"
              onClick={() => {
                playSwitchSound();
                updateStampState({ isStampMode: !stampData.isStampMode });
              }}
              className={`w-8 h-8 mx-auto border flex items-center justify-center text-xs shadow-[1px_1px_0_var(--ink)] rounded-sm transition-all cursor-pointer ${
                stampData.isStampMode
                  ? 'bg-[var(--vintage-terracotta)] text-white border-[var(--ink)]'
                  : 'bg-[var(--bg-card)] text-[var(--ink)] border-[var(--ink-rule)] hover:border-[var(--ink)]'
              }`}
              title={stampData.isStampMode ? 'Stamping Active (Click folio to seal)' : 'Activate Folio Stamper'}
            >
              🏮
            </button>
          </div>
        )}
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
