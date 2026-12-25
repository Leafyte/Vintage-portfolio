'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import GlassSurface, { GlassGroup, GlassLens } from '@/components/GlassSurface';
import { playSwitchSound } from '@/lib/sound';
import {
  Compass,
  FolderGit2,
  BookOpen,
  Terminal,
  Mail,
  Search,
  Sun,
  Moon,
} from 'lucide-react';

const DOCK_TABS = [
  { id: 'hero', label: 'Prologue', icon: Compass, sections: ['hero', 'about'] },
  { id: 'projects', label: 'Works', icon: FolderGit2, sections: ['projects'] },
  { id: 'research', label: 'Treatise', icon: BookOpen, sections: ['research', 'skills', 'experience'] },
  { id: 'activity', label: 'Ledger', icon: Terminal, sections: ['activity', 'blog', 'achievements'] },
  { id: 'contact', label: 'Contact', icon: Mail, sections: ['contact'] },
];

const GLASS_CONFIG = {
  tint: 'auto',
  tintOpacity: 0.7,
  frost: 10,
  refraction: 1,
  depth: 20,
  zoom: 1,
  dispersion: 0,
  shine: 1,
  lightAngle: 0,
  shadow: 0.5,
  saturation: 1,
  brightness: 1,
  elasticity: 1,
  followPointer: false,
};

export default function GlassFloatingDock() {
  const [activeTab, setActiveTab] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const manualLockRef = useRef(0);

  // Detect compact mobile viewport
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Sync theme state with document data-theme
  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.dataset.theme === 'dark');
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  // Scroll-spy to move the GlassLens smoothly as the user reads
  useEffect(() => {
    const handleScroll = () => {
      if (Date.now() < manualLockRef.current) return;
      const target = window.innerHeight * 0.35;
      let bestTab = 0;
      let bestDist = Infinity;

      DOCK_TABS.forEach((tab, tabIdx) => {
        tab.sections.forEach((sectionId) => {
          const el = document.getElementById(sectionId);
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const dist = Math.abs(rect.top - target);
          if (rect.top <= target + 100 && dist < bestDist) {
            bestDist = dist;
            bestTab = tabIdx;
          }
        });
      });

      setActiveTab(bestTab);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabChange = useCallback((idx) => {
    const tab = DOCK_TABS[idx];
    if (!tab) return;
    playSwitchSound();
    setActiveTab(idx);
    manualLockRef.current = Date.now() + 800;
    const targetEl = document.getElementById(tab.id);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleQuickSearch = useCallback(() => {
    playSwitchSound();
    const input = document.querySelector(
      'input[aria-label="Ask about projects, research, or experience"]'
    );
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => input.focus(), 350);
    } else {
      document.getElementById('activity')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleThemeToggle = useCallback(() => {
    const nextDark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    try {
      localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
    } catch {}
    setIsDark(nextDark);
    playSwitchSound();
  }, []);

  const pillHeight = isCompact ? 54 : 62;
  const pillRadius = Math.round(pillHeight / 2);
  const navWidth = isCompact ? 228 : 420;
  const actionSize = isCompact ? 50 : 62;

  return (
    <div
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      role="region"
      aria-label="Floating Liquid Glass Navigation Dock"
    >
      <div className="pointer-events-auto">
        <GlassGroup
          merge={16}
          refraction={GLASS_CONFIG.refraction}
          depth={GLASS_CONFIG.depth}
          zoom={GLASS_CONFIG.zoom}
          dispersion={GLASS_CONFIG.dispersion}
          frost={GLASS_CONFIG.frost}
          saturation={GLASS_CONFIG.saturation}
          brightness={GLASS_CONFIG.brightness}
          shine={GLASS_CONFIG.shine}
          lightAngle={GLASS_CONFIG.lightAngle}
          shadow={GLASS_CONFIG.shadow}
          followPointer={GLASS_CONFIG.followPointer}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: isCompact ? 8 : 12,
          }}
        >
          {/* Main Refractive Navigation Pill with draggable GlassLens */}
          <GlassSurface
            width={navWidth}
            height={pillHeight}
            borderRadius={pillRadius}
            {...GLASS_CONFIG}
          >
            <nav
              aria-label="Primary Folio Navigation"
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                height: pillHeight - 8,
                padding: '0 4px',
              }}
            >
              {DOCK_TABS.map(({ id, label, icon: Icon }, i) => {
                const isActive = activeTab === i;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleTabChange(i)}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={label}
                    style={{
                      flex: 1,
                      height: '100%',
                      background: 'none',
                      border: 0,
                      color: 'inherit',
                      font: 'inherit',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: isCompact ? 1 : 2,
                      padding: 0,
                      opacity: isActive ? 1 : 0.78,
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    <Icon size={isCompact ? 15 : 16} strokeWidth={isActive ? 2.3 : 1.8} />
                    {!isCompact && (
                      <span
                        className="font-poster uppercase tracking-[0.1em]"
                        style={{ fontSize: '0.64rem', lineHeight: 1 }}
                      >
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <GlassLens value={activeTab} onChange={handleTabChange} />
          </GlassSurface>

          {/* Merged Quick Inquiry / Search Glass Pill */}
          <GlassSurface
            width={actionSize}
            height={actionSize}
            borderRadius={Math.round(actionSize / 2)}
            {...GLASS_CONFIG}
          >
            <button
              type="button"
              onClick={handleQuickSearch}
              aria-label="Search Archive (Shortcut: /)"
              title="Search Archive (/)"
              style={{
                width: '100%',
                height: '100%',
                background: 'none',
                border: 0,
                color: 'inherit',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Search size={isCompact ? 17 : 19} strokeWidth={2} />
            </button>
          </GlassSurface>

          {/* Merged Theme Toggle Glass Pill */}
          <GlassSurface
            width={actionSize}
            height={actionSize}
            borderRadius={Math.round(actionSize / 2)}
            {...GLASS_CONFIG}
          >
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={isDark ? 'Switch to Daylight Folio' : 'Switch to Midnight Study'}
              title={isDark ? 'Switch to Daylight Folio' : 'Switch to Midnight Study'}
              style={{
                width: '100%',
                height: '100%',
                background: 'none',
                border: 0,
                color: 'inherit',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isDark ? (
                <Sun size={isCompact ? 17 : 19} strokeWidth={2} />
              ) : (
                <Moon size={isCompact ? 17 : 19} strokeWidth={2} />
              )}
            </button>
          </GlassSurface>
        </GlassGroup>
      </div>
    </div>
  );
}
