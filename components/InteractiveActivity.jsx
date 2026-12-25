'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { getAnswer } from '@/lib/qa';
import { Terminal, Send, Search, Sparkles, HelpCircle, Activity } from 'lucide-react';
import { playSwitchSound, playKeySound } from '@/lib/sound';

const CHIPS = [
  { label: 'Research Paper', question: 'Tell me about your research paper', plate: 'ICIDTSM 2026' },
  { label: 'Edge PRISM', question: 'What is the PRISM project?', plate: 'Raspberry Pi' },
  { label: 'Technical Stack', question: 'What is your tech stack?', plate: 'Full Repertoire' },
  { label: 'Apprenticeships', question: 'Are you open to internships?', plate: 'Open Status' },
];

function level(count) {
  if (!count) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

export default function InteractiveActivity({ handle = 'leafyte' }) {
  const [inputValue, setInputValue] = useState('');
  const [answer, setAnswer] = useState(null);
  const [activeCell, setActiveCell] = useState(null);
  const [ghData, setGhData] = useState(null);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(false);
  const inputRef = useRef(null);

  /* ── Fetch real GitHub contribution data ── */
  useEffect(() => {
    fetch('/api/github-contributions')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setGhData(data);
        setGhLoading(false);
      })
      .catch(() => {
        setGhError(true);
        setGhLoading(false);
      });
  }, []);

  /* ── Derive weeks/months from real OR fallback data ── */
  const days = useMemo(() => {
    if (ghData?.days?.length) {
      const raw = ghData.days.slice(-364);
      return raw.map((d) => ({ date: new Date(d.date + 'T00:00:00'), count: d.count }));
    }
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    return Array.from({ length: 364 }, (_, index) => {
      const date = new Date(end);
      date.setDate(end.getDate() - (363 - index));
      const count = (index * 17 + Math.floor(index / 7) * 5) % 13 < 4 ? 0 : (index * 7) % 12 + 1;
      return { date, count };
    });
  }, [ghData]);

  const total = ghData?.total ?? '—';

  const weeks = useMemo(() =>
    Array.from({ length: 52 }, (_, i) => days.slice(i * 7, i * 7 + 7)),
  [days]);

  const months = useMemo(() => {
    return weeks
      .map((week, i) => {
        const firstDay = week.find((day) => day.date.getDate() <= 7 && day.date.getDay() === 1);
        return firstDay
          ? { i, label: firstDay.date.toLocaleDateString('en-US', { month: 'short' }) }
          : null;
      })
      .filter(Boolean);
  }, [weeks]);

  // Focus with "/" key
  useEffect(() => {
    function handleKeyDown(e) {
      const tag = e.target.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';
      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && e.target === inputRef.current) {
        inputRef.current.blur();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleAsk(question) {
    const q = question.trim();
    if (!q) return;
    playSwitchSound();
    setAnswer({ q, a: getAnswer(q) });
    setInputValue('');
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    handleAsk(inputValue);
  }

  // Level cell background colors for vintage theme
  const getCellBg = (lvl) => {
    switch (lvl) {
      case 1: return 'rgba(116, 118, 75, 0.45)'; // Muted olive tint
      case 2: return 'rgba(40, 111, 112, 0.65)';  // Vintage teal medium
      case 3: return 'var(--vintage-teal)';       // Deep vintage teal
      case 4: return 'var(--vintage-indigo)';     // Rich indigo blue
      default: return 'var(--bg-card-alt)';      // Parchment empty
    }
  };

  return (
    <section id="activity" className="content-section" aria-label="Field Ledger and Archival Inquiries">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            SECTION VII &nbsp;·&nbsp; GITHUB ACTIVITY &amp; Q&amp;A
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">VII.</span>
            <span>Activity &amp; Ask Me</span>
          </h2>
          <p className="editorial-section-sub">
            GitHub contribution history and an interactive Q&amp;A search bar.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* 1. CONTRIBUTION GRAPH CARD (Vintage Meteorological Observation Ledger) */}
        <div className="journal-card corner-brackets p-6 sm:p-7 bg-[var(--bg-card)]">
          {/* Ledger Title Bar */}
          <div className="flex flex-wrap items-center justify-between pb-3 mb-5 border-b border-[var(--ink-rule)] gap-3">
            <div className="flex items-center gap-3">
              <span className="plate-badge plate-badge-teal">
                CODE BASE CADENCE
              </span>
              <span className="font-mono text-sm text-[var(--ink)] font-bold">
                {ghLoading ? '···' : ghError ? '—' : total.toLocaleString()} COMMITS RECORDED
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-faint)]">
              <span>LEDGER: PAST 365 DAYS</span>
              <span>&bull;</span>
              <span>@{handle}</span>
            </div>
          </div>

          {/* Grid Scroll Wrapper with Skeleton Loader for Slow Connections */}
          {ghLoading ? (
            <div className="space-y-2.5 py-2" aria-busy="true" aria-label="Loading GitHub contributions">
              <div className="flex justify-between gap-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="skeleton-shimmer h-3 w-7" />
                ))}
              </div>
              <div className="skeleton-shimmer h-[92px] w-full border border-[var(--ink-rule)]" />
            </div>
          ) : (
            <div className="overflow-x-auto pb-2 scrollbar-thin">
              <div className="min-w-[720px]">
                {/* Months Row */}
                <div className="relative h-5 mb-1.5 text-[0.68rem] font-mono uppercase tracking-wider text-[var(--ink-faint)]">
                  {months.map(({ i, label }) => (
                    <span
                      key={`${label}-${i}`}
                      className="absolute"
                      style={{ left: `${i * 13.5}px` }}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* 52 Weeks Grid */}
                <div className="flex gap-[3px]" role="grid" aria-label="GitHub Contributions Heatmap">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day) => {
                        const label = `${day.count} contributions on ${day.date.toLocaleDateString(
                          'en-US',
                          { month: 'short', day: 'numeric', year: 'numeric' }
                        )}`;
                        const lvl = level(day.count);
                        return (
                          <button
                            key={day.date.toISOString()}
                            type="button"
                            aria-label={label}
                            onMouseEnter={() => setActiveCell(label)}
                            onFocus={() => setActiveCell(label)}
                            onMouseLeave={() => setActiveCell(null)}
                            onBlur={() => setActiveCell(null)}
                            className="w-[10.5px] h-[10.5px] border border-[var(--ink-rule)] transition-transform hover:scale-125 hover:z-10 focus:outline-none"
                            style={{ backgroundColor: getCellBg(lvl) }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Ledger Footer */}
          <div className="pt-4 mt-3 border-t border-[var(--ink-rule)] flex flex-wrap items-center justify-between text-xs text-[var(--ink-light)] gap-2">
            <span className="font-editorial-body italic text-sm">
              {activeCell || (
                ghLoading ? 'Transmitting telemetry from GitHub…' :
                ghError   ? `Archival record unavailable · Visit @${handle}` :
                            `Verified chronological telemetry · @${handle}`
              )}
            </span>

            {/* Vintage Legend */}
            <div className="flex items-center gap-1.5 font-mono text-[0.68rem]">
              <span>DORMANT</span>
              <span className="w-2.5 h-2.5 border border-[var(--ink-rule)]" style={{ backgroundColor: getCellBg(0) }} />
              <span className="w-2.5 h-2.5 border border-[var(--ink-rule)]" style={{ backgroundColor: getCellBg(1) }} />
              <span className="w-2.5 h-2.5 border border-[var(--ink-rule)]" style={{ backgroundColor: getCellBg(2) }} />
              <span className="w-2.5 h-2.5 border border-[var(--ink-rule)]" style={{ backgroundColor: getCellBg(3) }} />
              <span className="w-2.5 h-2.5 border border-[var(--ink-rule)]" style={{ backgroundColor: getCellBg(4) }} />
              <span>ACTIVE</span>
            </div>
          </div>
        </div>

        {/* 2. ASK THE PORTFOLIO CARD (Archival Inquiry Desk) */}
        <div className="journal-card corner-brackets p-6 sm:p-7 bg-[var(--bg-surface)]">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)]">
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-[var(--vintage-orange)]" />
              <span className="font-poster text-xs uppercase tracking-[0.16em] text-[var(--ink)] font-bold">
                ASK ABOUT MY WORK
              </span>
            </div>
            <span className="font-mono text-[0.65rem] text-[var(--ink-faint)]">
              SHORTCUT: PRESS [/]
            </span>
          </div>

          <form onSubmit={handleFormSubmit} className="relative mb-4">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about my research, projects, skills, or availability..."
              className="w-full bg-[var(--bg-card)] border-2 border-[var(--ink)] px-4 py-3 pr-16 text-sm sm:text-base font-serif text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none focus:ring-1 focus:ring-[var(--vintage-teal)] shadow-[2px_2px_0_var(--ink)]"
              aria-label="Ask about projects, research, or experience"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-3 border border-[var(--ink)] bg-[var(--vintage-teal)] text-white hover:bg-[var(--vintage-teal-light)] font-poster text-xs uppercase tracking-wider flex items-center gap-1 transition-colors"
              aria-label="Submit inquiry"
            >
              <span>SEND</span>
              <Send size={11} />
            </button>
          </form>

          {/* Quick Inquiry Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)] mr-1">
              EXPEDITED INQUIRIES:
            </span>
            {CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAsk(chip.question)}
                className="font-mono text-xs px-2.5 py-1 border border-[var(--ink)] bg-[var(--bg-card)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-all shadow-[1px_1px_0_var(--ink)] flex items-center gap-1.5"
              >
                <span>{chip.label}</span>
                <span className="text-[0.6rem] text-[var(--vintage-orange)] font-bold">
                  [{chip.plate}]
                </span>
              </button>
            ))}
          </div>

          {/* Answer Box styled as an Official Archival Dispatch */}
          {answer && (
            <div className="mt-5 border-2 border-[var(--ink)] bg-[var(--bg-card)] p-4 sm:p-5 shadow-[3px_3px_0_var(--ink)] relative">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--ink-rule)]">
                <span className="font-poster text-[0.72rem] tracking-[0.14em] uppercase text-[var(--vintage-teal)] font-bold">
                  RECORDED ARCHIVAL DISPATCH
                </span>
                <button
                  type="button"
                  onClick={() => setAnswer(null)}
                  className="font-mono text-xs text-[var(--ink-faint)] hover:text-[var(--ink)]"
                >
                  [DISMISS ✕]
                </button>
              </div>

              <div className="font-serif font-bold text-sm text-[var(--ink)] mb-1">
                INQUIRY: &ldquo;{answer.q}&rdquo;
              </div>

              <div className="text-sm sm:text-base text-[var(--ink-light)] font-sans leading-relaxed pt-1">
                {answer.a}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
