'use client';

import { useState, useEffect } from 'react';
import { playStampSound, playSwitchSound } from '@/lib/sound';
import { Stamp, Check, Trash2, Sparkles } from 'lucide-react';

const STAMP_TYPES = [
  { id: 'verified', label: 'VERIFIED', text: 'VERIFIED MMXXVI', sub: 'MYSURU LABS', color: 'var(--vintage-terracotta)' },
  { id: 'expedition', label: 'EXPEDITION', text: 'ARCHIVAL FOLIO', sub: 'FIELD EXAM', color: 'var(--vintage-teal)' },
  { id: 'apparatus', label: 'APPARATUS', text: 'OFFLINE EDGE AI', sub: 'AIR-GAPPED', color: 'var(--vintage-orange)' },
];

export default function InteractiveStamper() {
  const [isStampMode, setIsStampMode] = useState(false);
  const [selectedStamp, setSelectedStamp] = useState(STAMP_TYPES[0]);
  const [stamps, setStamps] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isStampMode) return;

    const handlePageClick = (e) => {
      // Don't stamp if clicking inside stamper tool menu or buttons
      if (e.target.closest('#stamper-toolbar') || e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) {
        return;
      }

      playStampSound();

      const newStamp = {
        id: Date.now(),
        x: e.pageX,
        y: e.pageY,
        type: selectedStamp,
        rotation: (Math.random() - 0.5) * 16, // Organic slight tilt
      };

      setStamps((prev) => [...prev.slice(-14), newStamp]); // Keep up to 15 stamps
    };

    window.addEventListener('click', handlePageClick);
    return () => window.removeEventListener('click', handlePageClick);
  }, [isStampMode, selectedStamp]);

  return (
    <>
      {/* Placed Interactive Stamps across the Document */}
      {stamps.map((s) => (
        <div
          key={s.id}
          className="absolute pointer-events-none select-none z-30 transition-transform duration-200 animate-in zoom-in-50"
          style={{
            left: s.x,
            top: s.y,
            transform: `translate(-50%, -50%) rotate(${s.rotation}deg)`,
          }}
        >
          <div
            className="w-24 h-24 rounded-full border-2 border-dashed flex flex-col items-center justify-center p-2 text-center shadow-sm"
            style={{
              borderColor: s.type.color,
              color: s.type.color,
              backgroundColor: 'rgba(243, 235, 221, 0.45)',
              backdropFilter: 'blur(1px)',
            }}
          >
            <div className="w-20 h-20 rounded-full border border-current flex flex-col items-center justify-center p-1">
              <span className="font-poster text-[0.62rem] font-black uppercase tracking-widest leading-none">
                {s.type.text}
              </span>
              <span className="text-[0.68rem] my-0.5">✦</span>
              <span className="font-mono text-[0.52rem] uppercase tracking-wider leading-none">
                {s.type.sub}
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* Floating Stamper Control Widget (Bottom-Left) */}
      <div id="stamper-toolbar" className="fixed bottom-4 left-4 z-40">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              playSwitchSound();
              setIsStampMode(!isStampMode);
            }}
            className={`vintage-btn py-1.5 px-3 text-[0.72rem] tracking-wider uppercase flex items-center gap-2 border-2 ${
              isStampMode
                ? 'bg-[var(--vintage-terracotta)] text-white border-[var(--ink)] shadow-[2px_2px_0_var(--ink)]'
                : 'bg-[var(--bg-surface)] text-[var(--ink)] border-[var(--ink)] shadow-[2px_2px_0_var(--ink)]'
            }`}
            aria-pressed={isStampMode}
            title={isStampMode ? 'Stamping mode active: Click anywhere on folio to place seal' : 'Activate Folio Stamp Tool'}
          >
            <span>🏮</span>
            <span className="font-poster font-bold hidden sm:inline">
              {isStampMode ? 'STAMPING ACTIVE' : 'STAMP FOLIO'}
            </span>
            <span className="font-mono text-[0.65rem] opacity-90">
              [{selectedStamp.label}]
            </span>
          </button>

          {/* Quick Options Button */}
          <button
            type="button"
            onClick={() => {
              playSwitchSound();
              setIsMenuOpen(!isMenuOpen);
            }}
            className="vintage-btn py-1.5 px-2 bg-[var(--bg-surface)] text-[var(--ink)] border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--ink)] text-xs"
            aria-label="Stamp Tool Settings"
          >
            ⚙
          </button>

          {stamps.length > 0 && (
            <button
              type="button"
              onClick={() => {
                playSwitchSound();
                setStamps([]);
              }}
              className="vintage-btn py-1.5 px-2 bg-[var(--bg-surface)] text-[var(--ink-faint)] hover:text-red-600 border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--ink)] text-xs"
              title="Clear all stamps"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>

        {/* Expanded Stamp Chooser Menu */}
        {isMenuOpen && (
          <div className="absolute bottom-12 left-0 w-64 bg-[var(--bg-card)] border-2 border-[var(--ink)] p-3 shadow-[4px_4px_0_var(--ink)] space-y-2 animate-in fade-in zoom-in-95 duration-150">
            <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)] block mb-1">
              CHOOSE ARCHIVAL SEAL:
            </span>
            <div className="space-y-1.5">
              {STAMP_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    playStampSound();
                    setSelectedStamp(t);
                    setIsStampMode(true);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left p-2 border flex items-center justify-between text-xs transition-colors ${
                    selectedStamp.id === t.id
                      ? 'border-[var(--ink)] bg-[var(--bg-surface)] font-bold'
                      : 'border-[var(--ink-rule)] hover:border-[var(--ink)]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color }} />
                    <span className="font-poster text-[0.72rem] tracking-wider uppercase text-[var(--ink)]">
                      {t.text}
                    </span>
                  </div>
                  {selectedStamp.id === t.id && <Check size={13} style={{ color: t.color }} />}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-[var(--ink-rule)] text-[0.62rem] font-mono text-[var(--ink-faint)] text-center">
              Click anywhere on the folio to leave an impression.
            </div>
          </div>
        )}
      </div>
    </>
  );
}

