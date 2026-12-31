'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { playKeySound, playStampSound, playSwitchSound } from '@/lib/sound';

/**
 * VintagePreloader — Inspired by the 1895 Belle Époque Lithograph
 * ("Vélodrome d'Hiver — Exposition Internationale du Sport Vélocipédique")
 * 
 * Features:
 * 1. Classical Architectural Pavilion facade sketch with pennants & arched banner
 * 2. Sweeping arched display title: "PORTFOLIO MMXXVI" curving over sunburst rays
 * 3. Radiant amber-gold central sunburst halo with Art Nouveau flowing ribbons & fine spoke wheels
 * 4. Dual vintage carriage lanterns casting warm diagonal light beams
 * 5. Deep indigo exhibition plinth with gold lettering: "EXPOSITION INTERNATIONALE DE L'INGÉNIERIE & DU CODE"
 * 6. Measured, deliberate pacing (~3.6s) with milestone sound cues and instant skip on click/Space
 */
export default function VintagePreloader() {
  const [phase, setPhase] = useState('active'); // 'active' | 'stamped' | 'lifting' | 'done'
  const [statusText, setStatusText] = useState('1. DRAFTING BLUEPRINTS');
  const soundPlayedRef = useRef(false);
  const timersRef = useRef([]);
  const rafRef = useRef(null);
  const ringRef = useRef(null);
  const percentRef = useRef(null);

  const setVisualProgress = useCallback((pct) => {
    const clamped = Math.max(0, Math.min(100, pct));
    if (ringRef.current) {
      ringRef.current.style.strokeDashoffset = String(490 - (490 * clamped) / 100);
    }
    if (percentRef.current) {
      percentRef.current.textContent = String(Math.round(clamped));
    }
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const beginLift = useCallback(() => {
    // Wait two animation frames so the stamped state is cleanly painted before starting the GPU lift
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase('lifting');
        schedule(() => {
          setPhase('done');
          try {
            sessionStorage.setItem('folio-preloader-seen', 'true');
            document.documentElement.classList.add('preloader-skipped');
            delete document.documentElement.dataset.preloader;
            window.dispatchEvent(new CustomEvent('folio-preloader-done'));
          } catch (e) { }
        }, 880);
      });
    });
  }, [schedule]);

  // Complete and enter the portfolio smoothly
  const completeIntro = useCallback(() => {
    if (phase === 'lifting' || phase === 'done') return;

    clearScheduled();
    setVisualProgress(100);
    setStatusText('4. PORTFOLIO READY');

    if (!soundPlayedRef.current) {
      playStampSound();
      soundPlayedRef.current = true;
    } else {
      playSwitchSound();
    }

    setPhase('stamped');
    schedule(() => {
      beginLift();
    }, 200);
  }, [phase, clearScheduled, setVisualProgress, schedule, beginLift]);

  // Synchronous initial check & event listener setup
  useEffect(() => {
    const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const forceReplay = urlParams?.get('intro') === '1' || urlParams?.get('replay') === '1';

    try {
      const alreadySeen = sessionStorage.getItem('folio-preloader-seen');
      if (alreadySeen && !forceReplay) {
        setPhase('done');
        document.documentElement.classList.add('preloader-skipped');
        delete document.documentElement.dataset.preloader;
        window.dispatchEvent(new CustomEvent('folio-preloader-done'));
        return;
      }
    } catch (e) { }

    // Respect user reduced-motion setting
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      document.documentElement.classList.add('preloader-skipped');
      delete document.documentElement.dataset.preloader;
      window.dispatchEvent(new CustomEvent('folio-preloader-done'));
      return;
    }

    document.documentElement.dataset.preloader = 'active';

    // Custom replay event listener (e.g. from sidebar footer button)
    const handleReplay = () => {
      clearScheduled();
      soundPlayedRef.current = false;
      setVisualProgress(0);
      setStatusText('1. DRAFTING BLUEPRINTS');
      document.documentElement.dataset.preloader = 'active';
      document.documentElement.classList.remove('preloader-skipped');
      setPhase('active');
    };
    window.addEventListener('replay-folio-intro', handleReplay);

    return () => {
      window.removeEventListener('replay-folio-intro', handleReplay);
      clearScheduled();
      delete document.documentElement.dataset.preloader;
    };
  }, [clearScheduled, setVisualProgress]);

  // Keyboard shortcut listener (Space, Enter, Escape to enter immediately)
  useEffect(() => {
    if (phase === 'done') return;

    const handleKeyDown = (e) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        completeIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, completeIntro]);

  // Zero-rerender 60/120fps DOM-driven progress curve
  useEffect(() => {
    if (phase !== 'active') return;

    const durationMs = 950;
    let startTime = 0;
    let stage = 0;
    const milestonesPlayed = { m1: false, m2: false, m3: false };

    const tick = (now) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const current = eased * 100;

      setVisualProgress(current);

      if (current >= 28 && !milestonesPlayed.m1) {
        milestonesPlayed.m1 = true;
        playKeySound();
      } else if (current >= 56 && !milestonesPlayed.m2) {
        milestonesPlayed.m2 = true;
        playKeySound();
      } else if (current >= 84 && !milestonesPlayed.m3) {
        milestonesPlayed.m3 = true;
        playKeySound();
      }

      const nextStage = current < 28 ? 0 : current < 56 ? 1 : current < 84 ? 2 : 3;
      if (nextStage !== stage) {
        stage = nextStage;
        const labels = [
          '1. DRAFTING BLUEPRINTS',
          '2. PREPARING PROJECTS',
          '3. TUNING SYSTEMS',
          '4. PORTFOLIO READY',
        ];
        setStatusText(labels[stage]);
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setVisualProgress(100);
        setPhase('stamped');
        if (!soundPlayedRef.current) {
          playStampSound();
          soundPlayedRef.current = true;
        }
        schedule(() => {
          beginLift();
        }, 360);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase, setVisualProgress, schedule, beginLift]);

  if (phase === 'done') return null;

  const isLifting = phase === 'lifting';
  const isStamped = phase === 'stamped' || isLifting;

  return (
    <div
      id="vintage-preloader-root"
      role="dialog"
      aria-label="1895 Belle Époque Exposition Poster Ceremony"
      aria-modal="true"
      onClick={completeIntro}
      className={`fixed inset-0 z-[99999] overflow-hidden flex items-center justify-center p-3 sm:p-6 ${isLifting ? 'pointer-events-none' : 'cursor-pointer pointer-events-auto'
        }`}
      style={{
        backgroundColor: '#EADBC4',
        backgroundImage:
          'radial-gradient(circle at 50% 30%, rgba(245, 194, 93, 0.12) 0%, transparent 70%), radial-gradient(#252D35 0.5px, transparent 0.5px)',
        backgroundSize: '100% 100%, 18px 18px',
        opacity: isLifting ? 0 : 1,
        transform: isLifting ? 'translate3d(0, -18px, 0)' : 'translate3d(0, 0, 0)',
        transition: 'opacity 820ms cubic-bezier(0.16, 1, 0.3, 1), transform 820ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'opacity, transform',
        contain: 'layout style paint',
      }}
    >
      {/* ========================================================
          THE 1895 BELLE ÉPOQUE EXHIBITION POSTER FRAME
          ======================================================== */}
      <div
        className="relative w-full max-w-[620px] max-h-[95vh] overflow-y-auto bg-[#F4ECDC] dark:bg-[#1E252D] text-[#252D35] dark:text-[#F3EBDD] border-[3px] border-[#252D35] dark:border-[#DFB25E]/60 shadow-[8px_12px_0_rgba(37,45,53,0.35)] p-4 sm:p-7 flex flex-col items-center my-auto"
        style={{
          opacity: isLifting ? 0 : 1,
          transform: isLifting ? 'translate3d(0, -28px, 0) scale(0.97)' : 'translate3d(0, 0, 0) scale(1)',
          transition: 'transform 640ms cubic-bezier(0.16, 1, 0.3, 1), opacity 520ms cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'transform, opacity',
        }}
        onClick={(e) => {
          // Allow clicking anywhere inside the card to also proceed
        }}
      >
        {/* Fine inner hairline border */}
        <div className="absolute inset-1.5 border border-[#252D35]/30 dark:border-[#DFB25E]/30 pointer-events-none" />

        {/* Corner decorative bracket rosettes */}
        <div className="absolute top-2.5 left-2.5 font-spec text-[10px] text-[#252D35]/40 dark:text-[#DFB25E]/50">✦</div>
        <div className="absolute top-2.5 right-2.5 font-spec text-[10px] text-[#252D35]/40 dark:text-[#DFB25E]/50">✦</div>
        <div className="absolute bottom-2.5 left-2.5 font-spec text-[10px] text-[#252D35]/40 dark:text-[#DFB25E]/50">✦</div>
        <div className="absolute bottom-2.5 right-2.5 font-spec text-[10px] text-[#252D35]/40 dark:text-[#DFB25E]/50">✦</div>

        {/* ----------------------------------------------------
            TOP SECTION: Arched Banner & Classical Architectural Pavilion
            ---------------------------------------------------- */}
        <div className="w-full flex flex-col items-center text-center mb-1">
          {/* Outlined arched banner */}
          <div className="px-4 py-0.5 border-t-2 border-b-2 border-[#252D35] dark:border-[#DFB25E] font-poster text-[11px] sm:text-xs tracking-[0.28em] uppercase font-bold text-[#1C2E42] dark:text-[#DFB25E] mb-2">
            ENGINEERING & TECHNOLOGY.
          </div>

          {/* SVG Classical Exhibition Palace / Pavilion Facade */}
          <div className="w-full max-w-[420px] h-14 sm:h-16 text-[#252D35] dark:text-[#DFB25E]/80 opacity-90 my-0.5">
            <svg viewBox="0 0 400 65" className="w-full h-full" fill="none">
              {/* Ground & base terrace */}
              <line x1="20" y1="58" x2="380" y2="58" stroke="currentColor" strokeWidth="1.5" />
              <line x1="30" y1="61" x2="370" y2="61" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />

              {/* Left domed pavilion */}
              <rect x="35" y="30" width="60" height="28" stroke="currentColor" strokeWidth="1.2" />
              <path d="M 35 30 Q 65 10 95 30 Z" stroke="currentColor" strokeWidth="1.2" />
              <line x1="65" y1="10" x2="65" y2="4" stroke="currentColor" strokeWidth="1.2" />
              <polygon points="65,4 72,7 65,10" fill="currentColor" />
              {/* Glass arched fan window left */}
              <path d="M 45 58 A 20 20 0 0 1 85 58 Z" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

              {/* Central grand triumphal arch & pediment */}
              <rect x="155" y="24" width="90" height="34" stroke="currentColor" strokeWidth="1.5" />
              <polygon points="150,24 200,8 250,24" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="200" cy="18" r="3" fill="currentColor" />
              <line x1="200" y1="8" x2="200" y2="1" stroke="currentColor" strokeWidth="1.2" />
              <polygon points="200,1 210,4 200,7" fill="currentColor" />
              {/* Triumphal portal arch */}
              <path d="M 175 58 A 25 25 0 0 1 225 58" stroke="currentColor" strokeWidth="1.5" />
              <line x1="175" y1="58" x2="175" y2="42" stroke="currentColor" strokeWidth="1" />
              <line x1="225" y1="58" x2="225" y2="42" stroke="currentColor" strokeWidth="1" />

              {/* Right domed pavilion */}
              <rect x="305" y="30" width="60" height="28" stroke="currentColor" strokeWidth="1.2" />
              <path d="M 305 30 Q 335 10 365 30 Z" stroke="currentColor" strokeWidth="1.2" />
              <line x1="335" y1="10" x2="335" y2="4" stroke="currentColor" strokeWidth="1.2" />
              <polygon points="335,4 342,7 335,10" fill="currentColor" />
              {/* Glass arched fan window right */}
              <path d="M 315 58 A 20 20 0 0 1 355 58 Z" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

              {/* Classical Colonnades linking pavilions */}
              <line x1="95" y1="38" x2="155" y2="38" stroke="currentColor" strokeWidth="1" />
              <line x1="110" y1="38" x2="110" y2="58" stroke="currentColor" strokeWidth="0.8" />
              <line x1="125" y1="38" x2="125" y2="58" stroke="currentColor" strokeWidth="0.8" />
              <line x1="140" y1="38" x2="140" y2="58" stroke="currentColor" strokeWidth="0.8" />

              <line x1="250" y1="38" x2="305" y2="38" stroke="currentColor" strokeWidth="1" />
              <line x1="265" y1="38" x2="265" y2="58" stroke="currentColor" strokeWidth="0.8" />
              <line x1="280" y1="38" x2="280" y2="58" stroke="currentColor" strokeWidth="0.8" />
              <line x1="295" y1="38" x2="295" y2="58" stroke="currentColor" strokeWidth="0.8" />
            </svg>
          </div>
        </div>

        {/* ----------------------------------------------------
            SWEEPING ARCHED TITLE: "PORTFOLIO MMXXVI"
            (Curved over the top of the sunburst halo like "VELODROME D'HIVER")
            ---------------------------------------------------- */}
        <div className="w-full max-w-[460px] h-16 sm:h-20 -mb-2 relative">
          <svg viewBox="0 0 460 90" className="w-full h-full">
            <defs>
              {/* Curved upward arc path */}
              <path id="archTitlePath" d="M 40 85 Q 230 15 420 85" fill="none" />
            </defs>
            {/* Radiating lightning / speed rays flanking the title */}
            <path
              d="M 50 78 L 30 70 L 45 65 L 20 55 M 410 78 L 430 70 L 415 65 L 440 55"
              stroke="#1C2E42"
              strokeWidth="1.2"
              fill="none"
              className="dark:stroke-[#DFB25E]"
            />
            <text
              fill="#1C2E42"
              className="font-poster text-[32px] sm:text-[38px] font-extrabold tracking-[0.14em] uppercase dark:fill-[#F3EBDD]"
              style={{ filter: 'drop-shadow(1px 2px 0 rgba(223, 178, 94, 0.4))' }}
            >
              <textPath href="#archTitlePath" startOffset="50%" textAnchor="middle">
                PORTFOLIO
              </textPath>
            </text>
          </svg>
        </div>

        {/* ----------------------------------------------------
            CENTER ARTWORK: The Radiant Sunburst Halo & Spoked Apparatus
            ---------------------------------------------------- */}
        <div className="relative w-full flex items-center justify-center my-1">
          {/* Left Art Nouveau Flowing Ribbon & Rosette */}
          <div className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 w-14 h-28 pointer-events-none opacity-85 text-[#1C2E42] dark:text-[#DFB25E]">
            <svg viewBox="0 0 50 100" className="w-full h-full" fill="none" stroke="currentColor">
              <circle cx="35" cy="20" r="8" strokeWidth="1.2" fill="#EADBC4" />
              <path d="M 35 20 C 15 35, 10 55, 30 70 C 45 80, 20 95, 10 98" strokeWidth="1.5" />
              <path d="M 38 22 C 18 37, 13 57, 33 72" strokeWidth="0.8" strokeDasharray="2 2" />
            </svg>
          </div>

          {/* Right Art Nouveau Flowing Ribbon & Rosette */}
          <div className="hidden sm:block absolute right-2 top-1/2 -translate-y-1/2 w-14 h-28 pointer-events-none opacity-85 text-[#1C2E42] dark:text-[#DFB25E] scale-x-[-1]">
            <svg viewBox="0 0 50 100" className="w-full h-full" fill="none" stroke="currentColor">
              <circle cx="35" cy="20" r="8" strokeWidth="1.2" fill="#EADBC4" />
              <path d="M 35 20 C 15 35, 10 55, 30 70 C 45 80, 20 95, 10 98" strokeWidth="1.5" />
              <path d="M 38 22 C 18 37, 13 57, 33 72" strokeWidth="0.8" strokeDasharray="2 2" />
            </svg>
          </div>

          {/* Central Circular Halo with Radiant Sunburst & Spokes */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full flex items-center justify-center shadow-inner">
            {/* Luminous Warm Amber Gold Background Wash */}
            <div
              className="absolute inset-0 rounded-full border-2 border-[#252D35] dark:border-[#DFB25E]"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, #F5C25D 0%, #E8AF47 60%, #D4902B 100%)',
              }}
            />

            {/* Delicate Beaded Pearl Ring */}
            <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] pointer-events-none" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="#1C2E42"
                strokeWidth="1.5"
                strokeDasharray="2 4"
                opacity="0.65"
              />
            </svg>

            {/* Radiating Sunburst Rays (gentle rotation) */}
            <div className="absolute inset-3 rounded-full animate-[sunburstRotate_90s_linear_infinite] pointer-events-none opacity-40">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {[...Array(24)].map((_, i) => (
                  <line
                    key={i}
                    x1="100"
                    y1="100"
                    x2={(100 + 90 * Math.cos((i * 15 * Math.PI) / 180)).toFixed(2)}
                    y2={(100 + 90 * Math.sin((i * 15 * Math.PI) / 180)).toFixed(2)}
                    stroke="#1C2E42"
                    strokeWidth="0.8"
                  />
                ))}
              </svg>
            </div>

            {/* Active Drawing Ink Arc Gauge */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 200 200">
              <circle
                ref={ringRef}
                cx="100"
                cy="100"
                r="78"
                fill="none"
                stroke="#1C2E42"
                strokeWidth="4"
                strokeDasharray={490}
                strokeDashoffset={490}
                strokeLinecap="round"
              />
            </svg>

            {/* Inner Content: Progress Counter OR Final Stamped Wax Monogram */}
            {!isStamped ? (
              <div className="relative z-10 flex flex-col items-center justify-center text-center p-3 rounded-full bg-[#F4ECDC]/90 dark:bg-[#1E252D]/90 border border-[#252D35]/40 w-32 h-32 sm:w-36 sm:h-36 shadow-md">
                <span className="font-spec text-[9px] tracking-[0.22em] text-[#1C2E42]/70 dark:text-[#DFB25E] uppercase font-bold">
                  LOADING
                </span>
                <div className="font-poster text-3xl sm:text-4xl font-extrabold text-[#1C2E42] dark:text-[#F3EBDD] tracking-tight leading-none my-0.5 tabular-nums">
                  <span ref={percentRef}>0</span>
                  <span className="text-xl sm:text-2xl text-[#B95B37] ml-0.5">%</span>
                </div>
                <div className="w-8 h-0.5 bg-[#B95B37] my-1" />
                <span className="font-editorial-body italic text-[11px] sm:text-xs text-[#252D35]/80 dark:text-[#F3EBDD]/80 leading-none">
                  Karthik M.
                </span>
              </div>
            ) : (
              /* The Stamped Official Wax Seal */
              <div
                className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center text-center shadow-2xl border-4 border-[#8B3B1E] bg-gradient-to-br from-[#D96B43] via-[#B95B37] to-[#8C3C1E] animate-[stampImpact_0.25s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards]"
                style={{
                  boxShadow:
                    'inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(0,0,0,0.5), 0 8px 24px rgba(185,91,55,0.5)',
                }}
              >
                <div className="absolute inset-1.5 rounded-full border border-dashed border-[#F3EBDD]/60 pointer-events-none" />
                <span className="font-spec text-[8px] tracking-[0.24em] text-[#F3EBDD]/90 uppercase font-bold">
                  PORTFOLIO
                </span>
                <span className="font-poster text-3xl sm:text-4xl text-[#F3EBDD] font-extrabold tracking-wider leading-none my-0.5">
                  KM
                </span>
                <span className="font-spec text-[8px] tracking-[0.16em] text-[#F3EBDD]/90">
                  WORKING
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Milestone Status Caption */}
        <div className="my-2 text-center">
          <div className="font-spec text-[11px] sm:text-xs font-bold tracking-[0.18em] text-[#1C2E42] dark:text-[#DFB25E] uppercase">
            {statusText}
          </div>
          <div className="font-editorial-body italic text-xs text-[#252D35]/70 dark:text-[#F3EBDD]/60 mt-0.5">
            Engineering Portfolio &amp; Research Showcase
          </div>
        </div>

        {/* ----------------------------------------------------
            BOTTOM PLINTH & LANTERNS (Authentic to the 1895 Poster)
            ---------------------------------------------------- */}
        <div className="relative w-full mt-1">
          {/* Left Brass Carriage Lantern with Warm Light Beam */}
          <div className="absolute -left-2 -top-5 z-20 flex flex-col items-center">
            {/* Lantern Icon SVG */}
            <svg viewBox="0 0 32 36" className="w-7 h-8 text-[#252D35] dark:text-[#DFB25E]" fill="none">
              <circle cx="16" cy="18" r="10" stroke="currentColor" strokeWidth="2" fill="#DFB25E" />
              <circle cx="16" cy="18" r="6" fill="#FFF2B2" />
              <path d="M 16 8 L 16 2 M 12 2 L 20 2" stroke="currentColor" strokeWidth="1.5" />
              <rect x="13" y="28" width="6" height="5" fill="currentColor" />
            </svg>
            {/* Projected Diagonal Light Beam */}
            <div
              className={`w-28 h-20 origin-top-left -rotate-12 pointer-events-none transition-opacity duration-500 ${isStamped ? 'opacity-85' : 'opacity-40 animate-[lanternBeamPulse_2.5s_ease-in-out_infinite]'
                }`}
              style={{
                background:
                  'radial-gradient(ellipse at 0% 0%, rgba(245, 194, 93, 0.45) 0%, rgba(245, 194, 93, 0.12) 50%, transparent 80%)',
                clipPath: 'polygon(0% 0%, 100% 40%, 80% 100%, 0% 10%)',
              }}
            />
          </div>

          {/* Right Brass Carriage Lantern with Warm Light Beam */}
          <div className="absolute -right-2 -top-5 z-20 flex flex-col items-center">
            {/* Lantern Icon SVG */}
            <svg viewBox="0 0 32 36" className="w-7 h-8 text-[#252D35] dark:text-[#DFB25E]" fill="none">
              <circle cx="16" cy="18" r="10" stroke="currentColor" strokeWidth="2" fill="#DFB25E" />
              <circle cx="16" cy="18" r="6" fill="#FFF2B2" />
              <path d="M 16 8 L 16 2 M 12 2 L 20 2" stroke="currentColor" strokeWidth="1.5" />
              <rect x="13" y="28" width="6" height="5" fill="currentColor" />
            </svg>
            {/* Projected Diagonal Light Beam */}
            <div
              className={`w-28 h-20 origin-top-right rotate-12 pointer-events-none transition-opacity duration-500 ${isStamped ? 'opacity-85' : 'opacity-40 animate-[lanternBeamPulse_2.5s_ease-in-out_infinite]'
                }`}
              style={{
                background:
                  'radial-gradient(ellipse at 100% 0%, rgba(245, 194, 93, 0.45) 0%, rgba(245, 194, 93, 0.12) 50%, transparent 80%)',
                clipPath: 'polygon(100% 0%, 0% 40%, 20% 100%, 100% 10%)',
              }}
            />
          </div>

          {/* Row of small carriage bells / decorative tassels */}
          <div className="flex justify-center items-center gap-3 text-[#252D35]/50 dark:text-[#DFB25E]/60 text-xs mb-1">
            <span>🔔</span>
            <span>🔔</span>
            <span>🔔</span>
            <span>🔔</span>
            <span>🔔</span>
          </div>

          {/* The Solid Indigo Plinth / Cartouche */}
          <div className="w-full bg-[#1C2E42] text-[#F4ECDC] border-2 border-[#252D35] dark:border-[#DFB25E] p-3 sm:p-4 text-center shadow-lg relative">
            {/* Plinth corner brackets */}
            <div className="absolute top-1 left-1.5 text-[9px] text-[#DFB25E]/80">⌜</div>
            <div className="absolute top-1 right-1.5 text-[9px] text-[#DFB25E]/80">⌝</div>
            <div className="absolute bottom-1 left-1.5 text-[9px] text-[#DFB25E]/80">⌞</div>
            <div className="absolute bottom-1 right-1.5 text-[9px] text-[#DFB25E]/80">⌟</div>

            <div className="font-poster text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#DFB25E] font-bold">
              SELECTED WORKS
            </div>

            <div className="font-poster text-lg sm:text-xl font-bold tracking-[0.14em] uppercase text-[#F4ECDC] leading-snug my-0.5">
              ENGINEERING · AI · INNOVATION
            </div>

            <div className="font-spec text-[10px] sm:text-[11px] tracking-[0.18em] text-[#DFB25E] uppercase">
              KARTHIK M. — PORTFOLIO EDITION · DEVELOPER · RESEARCHER
            </div>

            {/* Skip / Enter Action */}
            <div className="mt-3 pt-2 border-t border-[#DFB25E]/30 flex flex-col sm:flex-row items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  completeIntro();
                }}
                className="px-4 py-1.5 bg-[#DFB25E] hover:bg-[#F5C25D] text-[#1C2E42] font-poster text-xs uppercase tracking-[0.16em] font-bold border border-[#1C2E42] shadow-[2px_2px_0_#0D1722] active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                ENTER PORTFOLIO [↵ Space]
              </button>
              <span className="font-editorial-body italic text-xs text-[#F4ECDC]/70">
                Click anywhere to open
              </span>
            </div>
          </div>

          {/* Lithographer imprint footer */}
          <div className="w-full flex justify-between items-center text-[8px] sm:text-[9px] font-spec tracking-widest text-[#252D35]/60 dark:text-[#DFB25E]/50 uppercase mt-2 px-1">
            <span>KARTHIK M. STUDIO</span>
            <span>INDEPENDENTLY BUILT</span>
            <span>WORLD · ABOVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
