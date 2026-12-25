'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { getAnswer } from '@/lib/qa';
import { Terminal, Send } from 'lucide-react';
import { playSwitchSound } from '@/lib/sound';

const CHIPS = [
  { label: 'Research Paper', question: 'Tell me about your research paper', tag: 'ICIDTSM 2026' },
  { label: 'PRISM Project', question: 'What is the PRISM project?', tag: 'Raspberry Pi' },
  { label: 'Tech Stack', question: 'What is your tech stack?', tag: 'Skills' },
  { label: 'Internships', question: 'Are you open to internships?', tag: 'Availability' },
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

  const weeks = useMemo(
    () => Array.from({ length: 52 }, (_, i) => days.slice(i * 7, i * 7 + 7)),
    [days]
  );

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

  const getCellBg = (lvl) => {
    switch (lvl) {
      case 1: return 'rgba(116, 118, 75, 0.45)';
      case 2: return 'rgba(40, 111, 112, 0.65)';
      case 3: return 'var(--vintage-teal)';
      case 4: return 'var(--vintage-indigo)';
      default: return 'var(--bg-card-alt)';
    }
  };

  return (
    <section id="activity" className="content-section" aria-label="GitHub Activity and Q&A">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            07 &nbsp;&middot;&nbsp; Code Activity &amp; Q&amp;A
          </span>
          <h2 className="editorial-section-title">
            <span>GitHub Activity &amp; Ask Me</span>
          </h2>
          <p className="editorial-section-sub">
            Live GitHub contribution history and an interactive Q&amp;A bar to ask about my work.
          </p>
        </div>
      </div>

      <div className="space-y-7">
        {/* 1. GitHub Contributions Card with Skeleton Loader */}
        <div className="journal-card corner-brackets p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between pb-3.5 mb-5 border-b border-[var(--ink-rule)] gap-3">
            <div className="flex items-center gap-3">
              <span className="plate-badge plate-badge-teal">
                GitHub Activity
              </span>
              {ghLoading ? (
                <div className="skeleton-shimmer h-5 w-44 rounded-full" />
              ) : (
                <span className="font-mono text-sm text-[var(--ink)] font-bold">
                  {ghError ? '—' : total.toLocaleString()} contributions in the last year
                </span>
              )}
            </div>

            <div className="font-mono text-xs text-[var(--ink-faint)]">
              @{handle}
            </div>
          </div>

          {ghLoading ? (
            /* Smooth Skeleton Loader while fetching GitHub data on slow connections */
            <div className="space-y-3 py-2" aria-busy="true" aria-label="Loading GitHub contributions">
              <div className="flex justify-between gap-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="skeleton-shimmer h-3.5 w-8 rounded-full" />
                ))}
              </div>
              <div className="skeleton-shimmer h-[92px] w-full rounded-2xl" />
            </div>
          ) : (
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[720px]">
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
                            className="w-[10.5px] h-[10.5px] rounded-[3px] border border-[var(--glass-border)] transition-transform hover:scale-125 hover:z-10 focus:outline-none"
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

          <div className="pt-4 mt-3 border-t border-[var(--ink-rule)] flex flex-wrap items-center justify-between text-xs text-[var(--ink-light)] gap-2">
            <span>
              {activeCell || (
                ghLoading
                  ? 'Fetching live GitHub activity...'
                  : ghError
                  ? `Live feed unavailable — visit github.com/${handle}`
                  : `Hover any day to inspect commit count · @${handle}`
              )}
            </span>

            <div className="flex items-center gap-1.5 font-mono text-[0.68rem]">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="w-3 h-3 rounded-[3px] border border-[var(--glass-border)]"
                  style={{ backgroundColor: getCellBg(lvl) }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* 2. Interactive Q&A Card */}
        <div className="journal-card corner-brackets p-6 sm:p-7">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--ink-rule)]">
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-[var(--vintage-orange)]" />
              <span className="font-sans text-sm font-bold text-[var(--ink)]">
                Ask About My Work
              </span>
            </div>
            <span className="font-mono text-xs text-[var(--ink-faint)]">
              Press / to focus
            </span>
          </div>

          <form onSubmit={handleFormSubmit} className="relative mb-4">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about my projects, research paper, tech stack, or availability..."
              className="w-full rounded-full bg-[var(--bg-card)]/90 border border-[var(--glass-border)] px-5 py-3 pr-24 text-sm sm:text-base font-sans text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--vintage-teal)] shadow-sm"
              aria-label="Ask about projects, research, or experience"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 bottom-1.5 px-4 rounded-full bg-[var(--vintage-teal)] text-white hover:bg-[var(--vintage-teal-light)] font-sans text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              aria-label="Send question"
            >
              <span>Ask</span>
              <Send size={12} />
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--ink-faint)] mr-1">
              Quick questions:
            </span>
            {CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAsk(chip.question)}
                className="font-sans text-xs font-medium px-3 py-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--bg-card)]/85 text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <span>{chip.label}</span>
                <span className="text-[0.65rem] text-[var(--vintage-orange)] font-mono font-bold">
                  {chip.tag}
                </span>
              </button>
            ))}
          </div>

          {answer && (
            <div className="mt-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/90 p-4 sm:p-5 shadow-md">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--ink-rule)]">
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-[var(--vintage-teal)]">
                  Answer
                </span>
                <button
                  type="button"
                  onClick={() => setAnswer(null)}
                  className="font-mono text-xs text-[var(--ink-faint)] hover:text-[var(--ink)] cursor-pointer"
                >
                  Close &times;
                </button>
              </div>

              <div className="font-serif font-bold text-sm text-[var(--ink)] mb-1">
                Q: &ldquo;{answer.q}&rdquo;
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
