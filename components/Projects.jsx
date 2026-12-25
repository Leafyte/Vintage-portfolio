'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { ArrowRight, ExternalLink, MoveHorizontal } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import { playSwitchSound } from '@/lib/sound';
import GlassSurface, { GlassLens } from '@/components/GlassSurface';
import LiquidDrag from '@/components/LiquidDrag';
import SkeletonImage from '@/components/SkeletonImage';

const VIEW_MODES = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'terminal', label: 'Terminal' },
];

const PROJECT_GLASS = {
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

const PROJECTS = [
  {
    id: 'prism',
    label: 'Project 01',
    category: 'Edge Computing & Conversational AI',
    title: 'PRISM',
    subtitle: 'Offline Conversational AI on Raspberry Pi',
    image: '/images/prism.webp',
    badge: 'Peer-Reviewed Research',
    badgeVariant: 'plate-badge-teal',
    description:
      'A fully offline conversational AI assistant built for resource-constrained edge devices (Raspberry Pi 4B). Combines quantized TinyLlama 1.1B with a local SQLite vector store to maintain context across multi-turn conversations without any internet connection.',
    specs: [
      { label: 'Hardware', val: 'Raspberry Pi 4B (4GB)' },
      { label: 'Model', val: 'Quantized TinyLlama 1.1B' },
      { label: 'Memory Store', val: 'Local Vector SQLite' },
      { label: 'Accuracy', val: '0.884 Multi-turn Score' },
    ],
    tags: ['Edge AI', 'TinyLlama', 'Ollama', 'Python', 'SQLite', 'Raspberry Pi'],
    githubUrl: 'https://github.com/leafyte/prism',
    liveUrl: 'https://prism-demo.com',
    highlight: 'Zero cloud dependencies — 22.6% better multi-turn recall than baseline.',
    blueprintDiagram: `
┌─────────────────────────────────────────────────────────────┐
│  PRISM ARCHITECTURE (RASPBERRY PI 4B · ARM CORTEX-A72)      │
├─────────────────────────────────────────────────────────────┤
│  [User Prompt] ──► [Context Window Buffer: SQLite Vector]   │
│                             │                               │
│                             ▼                               │
│                 [TinyLlama 1.1B (Q4_K_M)]                   │
│                             │                               │
│                             ▼                               │
│           [Temporal Decay Context Synthesizer]              │
│                             │                               │
│                             ▼                               │
│                [Offline Local Response]                     │
└─────────────────────────────────────────────────────────────┘`,
    asciiArt: `
  .--------------------------------------------------.
 /  [■] PRISM EDGE RUNTIME · OFFLINE CONVERSATION     \\
|  +------------------------------------------------+  |
|  | RAM: [████████░░░░░░░░░░░░] 912 MB / 4096 MB   |  |
|  | Context: 0.884 Recall Score (Multi-turn Valid) |  |
|  | Inference speed: 1.82s/turn on Raspberry Pi 4B |  |
|  | Network: Localhost :11434 (100% Offline)       |  |
|  +------------------------------------------------+  |
 \\____________________________________________________/
`,
  },
  {
    id: 'manaksetu',
    label: 'Project 02',
    category: 'Computer Vision & Compliance NLP',
    title: 'MANAKSETU',
    subtitle: 'Automated Legal Metrology Compliance Checker',
    image: '/images/manaksetu.webp',
    badge: 'SIH National Finalist',
    badgeVariant: 'plate-badge-orange',
    description:
      'An automated audit tool verifying e-commerce packaging compliance under the Indian Legal Metrology (Packaged Commodities) Rules. Combines multi-lingual OCR, layout parsing, and a rule engine to flag missing or invalid product declarations.',
    specs: [
      { label: 'Domain', val: 'Regulatory Compliance' },
      { label: 'Vision', val: 'Multi-lingual OCR' },
      { label: 'Rule Engine', val: 'Packaged Commodity 2011' },
      { label: 'Award', val: 'SIH National Finalist' },
    ],
    tags: ['Computer Vision', 'OCR', 'NLP', 'FastAPI', 'React', 'Legal Metrology'],
    githubUrl: 'https://github.com/leafyte/manaksetu',
    liveUrl: 'https://manaksetu.web.app',
    highlight: 'Built for the Ministry of Consumer Affairs inspection workflow.',
    blueprintDiagram: `
┌─────────────────────────────────────────────────────────────┐
│  MANAKSETU PIPELINE (LEGAL METROLOGY ACT 2009)              │
├─────────────────────────────────────────────────────────────┤
│  [Product Listing] ──► [Layout Parsing & OCR Engine]        │
│                                    │                        │
│                                    ▼                        │
│                 [Rule Verification Matrix: PCR 2011]        │
│                                    │                        │
│                                    ▼                        │
│         [Violation Report & Automated Notice Draft]         │
└─────────────────────────────────────────────────────────────┘`,
    asciiArt: `
  ┌───────────────────────────────────────────────────┐
  │  MANAKSETU COMPLIANCE VERIFICATION ENGINE         │
  │  STATUS: [NATIONAL FINALIST · SMART INDIA HACK]   │
  │  ------------------------------------------------ │
  │  Net Quantity:         [ VERIFIED · RULE 6(1)A ]  │
  │  Manufacturer Address: [ VERIFIED · RULE 6(1)B ]  │
  │  Consumer Care Info:   [ DETECTED · RULE 6(1)C ]  │
  │  Precision: 96.4% across 2,500 Catalog Products   │
  └───────────────────────────────────────────────────┘
`,
  },
  {
    id: 'sports-predictor',
    label: 'Project 03',
    category: 'Machine Learning & Sports Analytics',
    title: 'Sports Predictor',
    subtitle: 'Machine Learning Match Outcome Predictor',
    image: '/images/sports_predictor.webp',
    badge: 'ML Analytics',
    badgeVariant: 'plate-badge-olive',
    description:
      'A machine learning web app forecasting win probabilities for IPL cricket, NBA basketball, and European football matches. Uses 10+ years of historical stats, head-to-head trends, weather, and venue factors with gradient-boosted ensembles.',
    specs: [
      { label: 'Dataset', val: '10+ Years Match Data' },
      { label: 'Models', val: 'GBDT & Logistic Reg.' },
      { label: 'Backend', val: 'Flask REST API' },
      { label: 'Frontend', val: 'Interactive Odds UI' },
    ],
    tags: ['Machine Learning', 'Flask', 'Pandas', 'Scikit-Learn', 'Data Analytics'],
    githubUrl: 'https://github.com/leafyte/sports-predictor',
    liveUrl: 'https://sports-predictor-live.com',
    highlight: 'Includes dynamic Elo ratings and venue pitch factor adjustments.',
    blueprintDiagram: `
┌─────────────────────────────────────────────────────────────┐
│  SPORTS PREDICTION ENSEMBLE (HISTORICAL STATS PIPELINE)     │
├─────────────────────────────────────────────────────────────┤
│  [Match Stats & Lineups] ──► [Venue & Form Feature Weights] │
│                                        │                    │
│                                        ▼                    │
│                     [Gradient-Boosted Decision Trees]       │
│                                        │                    │
│                                        ▼                    │
│                 [Win Probability & Confidence Output]       │
└─────────────────────────────────────────────────────────────┘`,
    asciiArt: `
  ╔═══════════════════════════════════════════════════╗
  ║  SPORTS MATCH FORECASTING ENGINE                  ║
  ╠═══════════════════════════════════════════════════╣
  ║  IPL Cricket:   Team A [64.2%] vs Team B [35.8%]  ║
  ║  Top Features:  1. Venue Pitch Factor             ║
  ║                 2. Powerplay Scoring Rate         ║
  ║                 3. 5-Year Head-to-Head Form       ║
  ║  API Server:    Flask JSON Service                ║
  ╚═══════════════════════════════════════════════════╝
`,
  },
];

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const liquidRef = useRef(null);

  const [viewModes, setViewModes] = useState({
    prism: 'overview',
    manaksetu: 'overview',
    'sports-predictor': 'overview',
  });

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

  const liquidItems = useMemo(
    () =>
      isDark
        ? [
            {
              title: 'PRISM',
              image: '/images/prism.webp',
              background: '#193135',
              color: '#DDF0F0',
              imageScale: 1.04,
              alt: 'Offline Conversational AI on Raspberry Pi',
            },
            {
              title: 'MANAKSETU',
              image: '/images/manaksetu.webp',
              background: '#35221A',
              color: '#F5E1D2',
              imageScale: 1.04,
              alt: 'Automated Legal Metrology Compliance Checker',
            },
            {
              title: 'Sports Predictor',
              image: '/images/sports_predictor.webp',
              background: '#23291F',
              color: '#E5EAD9',
              imageScale: 1.04,
              alt: 'Machine Learning Match Outcome Predictor',
            },
          ]
        : [
            {
              title: 'PRISM',
              image: '/images/prism.webp',
              background: '#C3DCDC',
              color: '#132D30',
              imageScale: 1.04,
              alt: 'Offline Conversational AI on Raspberry Pi',
            },
            {
              title: 'MANAKSETU',
              image: '/images/manaksetu.webp',
              background: '#EED4BE',
              color: '#341D12',
              imageScale: 1.04,
              alt: 'Automated Legal Metrology Compliance Checker',
            },
            {
              title: 'Sports Predictor',
              image: '/images/sports_predictor.webp',
              background: '#D7DCC6',
              color: '#202617',
              imageScale: 1.04,
              alt: 'Machine Learning Match Outcome Predictor',
            },
          ],
    [isDark]
  );

  const setProjectView = (id, mode) => {
    playSwitchSound();
    setViewModes((prev) => ({ ...prev, [id]: mode }));
  };

  const visibleProjects = showAll
    ? PROJECTS.map((project, idx) => ({ project, idx }))
    : [{ project: PROJECTS[activeIdx] || PROJECTS[0], idx: activeIdx }];

  return (
    <section id="projects" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            03 &nbsp;&middot;&nbsp; Selected Work
          </span>
          <h2 className="editorial-section-title">
            <span>Featured Projects</span>
          </h2>
          <p className="editorial-section-sub">
            Drag across the showcase to switch projects and explore their architecture and specs below.
          </p>
        </div>

        <a
          href="https://github.com/leafyte"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-header-link"
        >
          <span>View All on GitHub</span>
          <ArrowRight size={14} />
        </a>
      </div>

      {/* LiquidDrag Interactive Showcase Stage */}
      <div className="journal-card p-3 sm:p-4 mb-6">
        <div className="relative h-[300px] sm:h-[400px] md:h-[460px] w-full rounded-2xl overflow-hidden border border-[var(--glass-border)]">
          <LiquidDrag
            ref={liquidRef}
            items={liquidItems}
            initialIndex={0}
            duration={0.85}
            dragSensitivity={1}
            distortion={1}
            dispersion={1}
            shine={1}
            titleSize={0.94}
            imageSize={1}
            rotateImages={false}
            fontFamily="Plus Jakarta Sans, Helvetica Neue, Arial, sans-serif"
            fontWeight={600}
            maxDpr={2}
            draggable
            keyboard
            showArrows
            loop
            ariaLabel="Featured projects interactive carousel"
            onIndexChange={(nextIdx) => {
              setActiveIdx(nextIdx);
              playSwitchSound();
            }}
          />
        </div>

        {/* Project Selector Strip */}
        <div className="pt-3.5 px-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {PROJECTS.map((project, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    if (activeIdx !== idx) {
                      liquidRef.current?.goTo(idx);
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--ink)] text-[var(--bg-surface)] border-[var(--ink)] shadow-sm'
                      : 'bg-transparent text-[var(--ink-light)] border-[var(--glass-border)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  0{idx + 1} &middot; {project.title}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--ink-faint)]">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[0.7rem]">
              <MoveHorizontal size={13} className="text-[var(--vintage-teal)]" />
              <span>Drag or use &larr; &rarr; keys</span>
            </span>
            <button
              type="button"
              onClick={() => {
                playSwitchSound();
                setShowAll((prev) => !prev);
              }}
              className="px-3 py-1 rounded-full border border-[var(--glass-border)] text-[var(--ink-light)] hover:text-[var(--ink)] hover:border-[var(--ink)] font-sans text-xs font-medium transition-colors cursor-pointer"
            >
              {showAll ? 'Show Selected Only' : 'Show All 3'}
            </button>
          </div>
        </div>
      </div>

      {/* Synced Project Details Card(s) */}
      <div className="space-y-8">
        {visibleProjects.map(({ project, idx }) => {
          const currentMode = viewModes[project.id] || 'overview';

          return (
            <article
              key={project.id}
              className="journal-card corner-brackets p-6 sm:p-8 overflow-hidden transition-all duration-300"
            >
              {/* Card Header & Liquid Glass Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between pb-4 mb-5 border-b border-[var(--ink-rule)] gap-3">
                <div className="flex items-center gap-3">
                  <span className={`plate-badge ${project.badgeVariant}`}>
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-faint)]">
                    {project.label}
                  </span>
                </div>

                {/* Liquid Glass Mode Switcher */}
                <GlassSurface
                  width={300}
                  height={44}
                  borderRadius={22}
                  {...PROJECT_GLASS}
                >
                  <nav
                    aria-label={`${project.title} view mode`}
                    style={{
                      display: 'flex',
                      width: '100%',
                      height: 36,
                      padding: '0 4px',
                    }}
                  >
                    {VIEW_MODES.map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setProjectView(project.id, mode.id)}
                        className="font-sans"
                        style={{
                          flex: 1,
                          background: 'none',
                          border: 0,
                          color: 'inherit',
                          fontSize: '0.74rem',
                          fontWeight: currentMode === mode.id ? 700 : 500,
                          cursor: 'pointer',
                        }}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </nav>
                  <GlassLens
                    value={Math.max(0, VIEW_MODES.findIndex((m) => m.id === currentMode))}
                    onChange={(i) => {
                      const next = VIEW_MODES[i];
                      if (next) setProjectView(project.id, next.id);
                    }}
                  />
                </GlassSurface>
              </div>

              {/* Dynamic View Content */}
              {currentMode === 'architecture' ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                        {project.title} &mdash; System Architecture
                      </h3>
                      <p className="text-sm text-[var(--vintage-teal)]">
                        Data flow and component pipeline
                      </p>
                    </div>
                  </div>

                  <pre className="p-5 rounded-2xl bg-[var(--bg-surface)]/90 border border-[var(--glass-border)] font-mono text-xs sm:text-sm text-[var(--ink)] overflow-x-auto shadow-inner">
                    {project.blueprintDiagram}
                  </pre>

                  <div className="flex items-center justify-end text-xs">
                    <button
                      type="button"
                      onClick={() => setProjectView(project.id, 'overview')}
                      className="underline text-[var(--vintage-teal)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      &larr; Back to Overview
                    </button>
                  </div>
                </div>
              ) : currentMode === 'terminal' ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                      {project.title} &mdash; Runtime Snapshot
                    </h3>
                    <p className="text-sm text-[var(--vintage-orange)]">
                      Measured performance &amp; status output
                    </p>
                  </div>

                  <pre className="p-5 rounded-2xl bg-[#181E24] text-[#F3EBDD] border border-[var(--glass-border)] font-mono text-xs sm:text-sm overflow-x-auto shadow-lg">
                    {project.asciiArt}
                  </pre>

                  <div className="flex items-center justify-end text-xs">
                    <button
                      type="button"
                      onClick={() => setProjectView(project.id, 'overview')}
                      className="underline text-[var(--vintage-teal)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      &larr; Back to Overview
                    </button>
                  </div>
                </div>
              ) : (
                /* Overview Mode: avoids repeating the LiquidDrag preview image when focused */
                <div className={showAll ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-start' : 'space-y-5'}>
                  {showAll && (
                    <div className="lg:col-span-5 space-y-3">
                      <div className="rounded-2xl border border-[var(--glass-border)] p-2 bg-[var(--bg-card-alt)]/70">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]">
                          <SkeletonImage
                            src={project.image}
                            alt={`${project.title} preview`}
                            wrapperClassName="w-full h-full"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={showAll ? 'lg:col-span-7 space-y-4' : 'space-y-5'}>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-base text-[var(--vintage-teal)] font-medium mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--ink-light)] leading-relaxed font-sans">
                      {project.description}
                    </p>

                    <p className="text-sm text-[var(--vintage-terracotta)] font-medium">
                      Highlight: {project.highlight}
                    </p>

                    {/* Key Specs */}
                    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-4">
                      <div className="font-poster text-[0.7rem] tracking-[0.14em] uppercase text-[var(--ink-faint)] mb-2.5 font-bold">
                        Key Specifications
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        {project.specs.map((spec, sIdx) => (
                          <div key={sIdx} className="space-y-0.5">
                            <span className="block font-mono text-[0.65rem] text-[var(--ink-faint)] uppercase">
                              {spec.label}
                            </span>
                            <span className="font-sans font-bold text-[var(--ink)] text-xs sm:text-sm block leading-tight">
                              {spec.val}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap items-center gap-2">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-xs px-3 py-1 rounded-full border border-[var(--glass-border)] bg-[var(--bg-card)]/80 text-[var(--ink-light)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vintage-btn text-xs py-2 px-4"
                      >
                        <GithubIcon size={14} />
                        <span>View Source Code</span>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vintage-btn vintage-btn-primary text-xs py-2 px-4"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
