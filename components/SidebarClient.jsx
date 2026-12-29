'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import ThemeControls from '@/components/ThemeSoundControls';
import { playSwitchSound } from '@/lib/sound';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero',         num: 'I',    label: 'Home' },
  { id: 'about',        num: 'II',   label: 'About' },
  { id: 'projects',     num: 'III',  label: 'Projects' },
  { id: 'research',     num: 'IV',   label: 'Research' },
  { id: 'skills',       num: 'V',    label: 'Skills' },
  { id: 'experience',   num: 'VI',   label: 'Experience' },
  { id: 'activity',     num: 'VII',  label: 'Activity' },
  { id: 'blog',         num: 'VIII', label: 'Blog' },
  { id: 'achievements', num: 'IX',   label: 'Achievements' },
  { id: 'contact',      num: 'X',    label: 'Contact' },
];

const PROXIMITY_RADIUS = 100;
const SMOOTHING_MS = 100;
const smoothFalloff = (p) => p * p * (3 - 2 * p);

export default function SidebarClient() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // LineSidebar-style smooth rAF proximity hover animation refs
  const navRef = useRef(null);
  const itemRefs = useRef([]);
  const targetsRef = useRef(NAV_ITEMS.map(() => 0));
  const currentRef = useRef(NAV_ITEMS.map(() => 0));
  const rafRef = useRef(null);
  const lastRef = useRef(0);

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

  // Single rAF loop easing every item's --effect smoothly toward cursor proximity
  const runFrame = useCallback((now) => {
    const dt = Math.min((now - lastRef.current) / 1000, 0.05);
    lastRef.current = now;
    const tau = SMOOTHING_MS / 1000;
    const k = 1 - Math.exp(-dt / tau);

    let moving = false;
    const elements = itemRefs.current;
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      if (!el) continue;
      const target = targetsRef.current[i] || 0;
      const cur = currentRef.current[i] || 0;
      const next = cur + (target - cur) * k;
      const settled = Math.abs(target - next) < 0.0015;
      const value = settled ? target : next;
      currentRef.current[i] = value;
      el.style.setProperty('--effect', value.toFixed(4));
      if (!settled) moving = true;
    }

    rafRef.current = moving ? requestAnimationFrame(runFrame) : null;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
    }
    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const handlePointerMove = useCallback(
    (e) => {
      const nav = navRef.current;
      if (!nav) return;
      const rect = nav.getBoundingClientRect();
      const pointerY = e.clientY - rect.top;
      const elements = itemRefs.current;
      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        if (!el) continue;
        const center = el.offsetTop + el.offsetHeight / 2;
        const distance = Math.abs(pointerY - center);
        targetsRef.current[i] = smoothFalloff(Math.max(0, 1 - distance / PROXIMITY_RADIUS));
      }
      startLoop();
    },
    [startLoop]
  );

  const handlePointerLeave = useCallback(() => {
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    },
    []
  );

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
        <nav
          ref={navRef}
          className="space-y-1 relative"
          aria-label="Table of Contents"
          onPointerMove={!isCollapsed ? handlePointerMove : undefined}
          onPointerLeave={!isCollapsed ? handlePointerLeave : undefined}
        >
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

            /* Expanded Vintage Box Item with Smooth Proximity Hover Wave */
            return (
              <a
                key={id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                href={`#${id}`}
                onClick={playSwitchSound}
                className={`group flex items-center gap-2.5 px-2 py-1.5 text-xs border-l-2 relative rounded-sm ${
                  isActive
                    ? 'text-[var(--ink)] font-semibold bg-[rgba(40,111,112,0.12)] border-[var(--vintage-teal)] shadow-sm'
                    : 'text-[var(--ink-light)] border-transparent hover:bg-[rgba(37,45,53,0.04)]'
                }`}
                style={{
                  '--effect': 0,
                  backgroundColor: isActive
                    ? undefined
                    : 'rgba(40, 111, 112, calc(var(--effect, 0) * 0.08))',
                }}
                aria-current={isActive ? 'location' : undefined}
              >
                <span
                  className={`w-7 h-7 flex-shrink-0 flex items-center justify-center font-mono text-[0.55rem] tracking-[-0.04em] leading-none rounded-full border ${
                    isActive
                      ? 'bg-[var(--vintage-teal)] text-white border-[var(--vintage-teal)]'
                      : 'bg-[var(--bg-card)] text-[var(--ink-faint)] border-[var(--ink-rule)]'
                  }`}
                  style={{
                    transform: 'scale(calc(1 + var(--effect, 0) * 0.1))',
                    borderColor: isActive
                      ? undefined
                      : 'color-mix(in srgb, var(--vintage-teal) calc(var(--effect, 0) * 100%), var(--ink-rule))',
                    color: isActive
                      ? undefined
                      : 'color-mix(in srgb, var(--vintage-teal) calc(var(--effect, 0) * 100%), var(--ink-faint))',
                  }}
                >
                  {num}
                </span>

                <div
                  className="flex-1 min-w-0"
                  style={{
                    transform: 'translateX(calc(var(--effect, 0) * 10px))',
                  }}
                >
                  <div className="flex items-center justify-between pr-2">
                    <span
                      className="font-poster text-[0.74rem] uppercase tracking-[0.08em] truncate"
                      style={{
                        color: isActive
                          ? undefined
                          : 'color-mix(in srgb, var(--vintage-teal) calc(var(--effect, 0) * 100%), var(--ink-light))',
                      }}
                    >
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
