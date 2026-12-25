'use client';

import { useState } from 'react';
import { FolderGit2, ArrowRight, ExternalLink, Cpu, ShieldCheck, TrendingUp, Layers, Terminal, FileCode, Check } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import { playSwitchSound } from '@/lib/sound';
import SkeletonImage from '@/components/SkeletonImage';

const PROJECTS = [
  {
    id: 'prism',
    plate: 'EXHIBIT A · SPECIMEN 01',
    category: 'Edge Computing & Conversational AI',
    title: 'PRISM',
    subtitle: 'Offline Conversational Intelligence on Constrained Silicon',
    image: '/images/prism.webp',
    badge: 'PEER-REVIEWED RESEARCH',
    badgeVariant: 'plate-badge-teal',
    description:
      'A hybrid contextual reasoning architecture and fully offline conversational agent engineered for resource-constrained edge devices (Raspberry Pi 4B). Combines quantized TinyLlama 1.1B with an air-gapped contextual retrieval store to prevent context degradation across multi-turn exchanges.',
    specs: [
      { label: 'Platform', val: 'Raspberry Pi 4B (4GB)' },
      { label: 'Inference', val: 'Quantized TinyLlama 1.1B' },
      { label: 'Retrieval', val: 'Contextual Vector SQLite' },
      { label: 'Evaluation', val: '0.884 Multi-turn Acc.' },
    ],
    tags: ['Edge AI', 'TinyLlama', 'Ollama', 'Python', 'SQLite', 'Raspberry Pi'],
    githubUrl: 'https://github.com/leafyte/prism',
    liveUrl: 'https://prism-demo.com',
    handwrittenNote: '“Zero cloud dependencies — 22.6% over baseline context recall”',
    blueprintDiagram: `
┌─────────────────────────────────────────────────────────────┐
│  PRISM EMBEDDED TOPOLOGY (RASPBERRY PI 4B · CORTEX-A72)     │
├─────────────────────────────────────────────────────────────┤
│  [Prompt Input] ──► [Context Window Buffer: SQLite Vector]   │
│                             │                               │
│                             ▼                               │
│                 [TinyLlama 1.1B (Q4_K_M)]                   │
│                             │                               │
│                             ▼                               │
│           [Temporal Decay Context Synthesizer]              │
│                             │                               │
│                             ▼                               │
│             [Deterministic Offline Response]                │
└─────────────────────────────────────────────────────────────┘`,
    asciiArt: `
  .--------------------------------------------------.
 /  [■] PRISM EDGE KERNEL · AIR-GAPPED CONVERSATION   \\
|  +------------------------------------------------+  |
|  | RAM: [████████░░░░░░░░░░░░] 912 MB / 4096 MB   |  |
|  | Context: 0.884 Recall Score (Multi-turn Valid) |  |
|  | Inference latency: 1.82s/token batch on Pi 4B  |  |
|  | Socket: Localhost loopback :11434 (No Egress)  |  |
|  +------------------------------------------------+  |
 \\____________________________________________________/
`,
  },
  {
    id: 'manaksetu',
    plate: 'EXHIBIT B · SPECIMEN 02',
    category: 'Computer Vision & Regulatory NLP',
    title: 'MANAKSETU',
    subtitle: 'Automated Legal Metrology Compliance Inspection Platform',
    image: '/images/manaksetu.webp',
    badge: 'SIH NATIONAL FINALIST',
    badgeVariant: 'plate-badge-orange',
    description:
      'An intelligent audit apparatus automating compliance verification under the Indian Legal Metrology (Packaged Commodities) Rules. Integrates optical character recognition, bounding-box layout parsing, and a deterministic regulatory rule matrix to detect illicit labeling and packaging non-conformities.',
    specs: [
      { label: 'Domain', val: 'Govt. Standards Audit' },
      { label: 'Vision', val: 'Multi-lingual OCR Engine' },
      { label: 'Rules Engine', val: 'Packaged Commodity 2011' },
      { label: 'Recognition', val: 'National Finalist (SIH)' },
    ],
    tags: ['Computer Vision', 'OCR', 'NLP', 'FastAPI', 'React', 'Legal Metrology'],
    githubUrl: 'https://github.com/leafyte/manaksetu',
    liveUrl: 'https://manaksetu.web.app',
    handwrittenNote: '“Built for the Ministry of Consumer Affairs inspection workflow”',
    blueprintDiagram: `
┌─────────────────────────────────────────────────────────────┐
│  MANAKSETU REGULATORY PIPELINE (LEGAL METROLOGY ACT 2009)   │
├─────────────────────────────────────────────────────────────┤
│  [E-Commerce SKU Stream] ──► [Layout Parsing / OCR Engine]  │
│                                      │                      │
│                                      ▼                      │
│                 [Rule Verification Matrix: PCR 2011]        │
│                                      │                      │
│                                      ▼                      │
│         [Violation Heatmap & Automated Notice Dispatch]     │
└─────────────────────────────────────────────────────────────┘`,
    asciiArt: `
  ┌───────────────────────────────────────────────────┐
  │  MANAKSETU STANDARDS VERIFICATION DESK             │
  │  STATUS: [NATIONAL FINALIST · SMART INDIA HACK]   │
  │  ------------------------------------------------ │
  │  Net Quantity Stamp:   [ VERIFIED · RULE 6(1)A ]  │
  │  Manufacturer Address: [ VERIFIED · RULE 6(1)B ]  │
  │  Consumer Care Contact:[ DETECTED · RULE 6(1)C ]  │
  │  Compliance Precision: 96.4% on 2,500 Catalog SKUs│
  └───────────────────────────────────────────────────┘
`,
  },
  {
    id: 'sports-predictor',
    plate: 'EXHIBIT C · SPECIMEN 03',
    category: 'Statistical Modeling & Predictive Analytics',
    title: 'Sports Predictor',
    subtitle: 'Multivariate Forecasting Almanac for Match Outcomes',
    image: '/images/sports_predictor.webp',
    badge: 'ANALYTICAL ALMANAC',
    badgeVariant: 'plate-badge-olive',
    description:
      'A machine learning prediction engine modeling outcome probabilities for IPL cricket, NBA basketball, and European football fixtures. Synthesizes decade-long telemetry, head-to-head match histories, weather conditions, and pitch decay factors via gradient-boosted ensembles.',
    specs: [
      { label: 'Datasets', val: '10+ Years Historical Data' },
      { label: 'Algorithms', val: 'GBDT & Logistic Regressors' },
      { label: 'Serving', val: 'Flask RESTful Service' },
      { label: 'Interface', val: 'Interactive Odds Visualizer' },
    ],
    tags: ['Machine Learning', 'Flask', 'Pandas', 'Scikit-Learn', 'Data Analytics'],
    githubUrl: 'https://github.com/leafyte/sports-predictor',
    liveUrl: 'https://sports-predictor-live.com',
    handwrittenNote: '“Dynamic Elo adjustments & venue pitch erosion factors”',
    blueprintDiagram: `
┌─────────────────────────────────────────────────────────────┐
│  SPORTS PREDICTION ENSEMBLE (HISTORICAL TELEMETRY MATRIX)   │
├─────────────────────────────────────────────────────────────┤
│  [Live Odds & Lineups] ──► [Pitch & Decay Feature Weights]  │
│                                      │                      │
│                                      ▼                      │
│                     [Gradient-Boosted Decision Trees]       │
│                                      │                      │
│                                      ▼                      │
│             [Probabilistic Match Outcome Distribution]      │
└─────────────────────────────────────────────────────────────┘`,
    asciiArt: `
  ╔═══════════════════════════════════════════════════╗
  ║  SPORTING ALMANAC & ODDS FORECASTING ENGINE       ║
  ╠═══════════════════════════════════════════════════╣
  ║  IPL Cricket:   Team A [64.2%] vs Team B [35.8%]  ║
  ║  Feature Rank:  1. Venue Pitch Erosion Index      ║
  ║                 2. Powerplay Boundary Frequency   ║
  ║                 3. Head-to-Head 5-Year Drift      ║
  ║  Serving Engine: Flask JSON API · Zero Drift      ║
  ╚═══════════════════════════════════════════════════╝
`,
  },
];

export default function Projects() {
  // Track active tactile tab for each project: 'folio' | 'blueprint' | 'ascii'
  const [viewModes, setViewModes] = useState({
    prism: 'folio',
    manaksetu: 'folio',
    'sports-predictor': 'folio',
  });

  const setProjectView = (id, mode) => {
    playSwitchSound();
    setViewModes((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="projects" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            SECTION III &nbsp;·&nbsp; SELECTED PROJECTS
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">III.</span>
            <span>Featured Projects</span>
          </h2>
          <p className="editorial-section-sub">
            Working prototypes, deployed systems, and software engineering projects.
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

      {/* Projects Stack */}
      <div className="space-y-10">
        {PROJECTS.map((project, idx) => {
          const currentMode = viewModes[project.id] || 'folio';

          return (
            <article
              key={project.id}
              className="journal-card corner-brackets p-5 sm:p-7 bg-[var(--bg-card)] overflow-hidden transition-all duration-300"
            >
              {/* Top Plate Ledger Banner & Tactile View Mode Selector */}
              <div className="flex flex-wrap items-center justify-between pb-3 mb-5 border-b border-[var(--ink-rule)] gap-3">
                <div className="flex items-center gap-3">
                  <span className={`plate-badge ${project.badgeVariant}`}>
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--ink-faint)]">
                    {project.plate}
                  </span>
                </div>

                {/* Tactile Mode Switcher */}
                <div className="flex items-center border border-[var(--ink)] bg-[var(--bg-surface)] p-0.5 shadow-[1px_1px_0_var(--ink)]">
                  <button
                    type="button"
                    onClick={() => setProjectView(project.id, 'folio')}
                    className={`px-2.5 py-1 text-[0.68rem] font-poster uppercase tracking-wider transition-colors ${
                      currentMode === 'folio'
                        ? 'bg-[var(--ink)] text-[var(--bg-surface)] font-bold'
                        : 'text-[var(--ink-light)] hover:text-[var(--ink)]'
                    }`}
                  >
                    📜 Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectView(project.id, 'blueprint')}
                    className={`px-2.5 py-1 text-[0.68rem] font-poster uppercase tracking-wider transition-colors ${
                      currentMode === 'blueprint'
                        ? 'bg-[var(--ink)] text-[var(--bg-surface)] font-bold'
                        : 'text-[var(--ink-light)] hover:text-[var(--ink)]'
                    }`}
                  >
                    📐 Architecture
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectView(project.id, 'ascii')}
                    className={`px-2.5 py-1 text-[0.68rem] font-poster uppercase tracking-wider transition-colors ${
                      currentMode === 'ascii'
                        ? 'bg-[var(--ink)] text-[var(--bg-surface)] font-bold'
                        : 'text-[var(--ink-light)] hover:text-[var(--ink)]'
                    }`}
                  >
                    ⌨ Terminal
                  </button>
                </div>
              </div>

              {/* Dynamic View Mode Content */}
              {currentMode === 'blueprint' ? (
                /* Mode 2: Blueprint Schematic View */
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                        {project.title} &mdash; Architectural Schematic
                      </h3>
                      <p className="font-editorial-body text-sm italic text-[var(--vintage-teal)]">
                        Low-level data flow and modular hardware interconnect topology
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-faint)]">
                      SPEC-BLUEPRINT N° {idx + 1}
                    </span>
                  </div>

                  <pre className="p-4 bg-[var(--bg-surface)] border-2 border-[var(--ink)] font-mono text-xs sm:text-sm text-[var(--ink)] overflow-x-auto shadow-[2px_2px_0_var(--ink)]">
                    {project.blueprintDiagram}
                  </pre>

                  <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-faint)]">
                    <span>STATUS: VALIDATED SCHEMATIC</span>
                    <button
                      type="button"
                      onClick={() => setProjectView(project.id, 'folio')}
                      className="underline text-[var(--vintage-teal)] hover:text-[var(--ink)]"
                    >
                      ← Return to Narrative Folio
                    </button>
                  </div>
                </div>
              ) : currentMode === 'ascii' ? (
                /* Mode 3: ASCII Terminal Matrix View */
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                        {project.title} &mdash; ASCII Machine State
                      </h3>
                      <p className="font-editorial-body text-sm italic text-[var(--vintage-orange)]">
                        Quantized runtime telemetric ledger
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-faint)]">
                      TERMINAL FEED
                    </span>
                  </div>

                  <pre className="p-4 bg-[#181E24] text-[#E9DCC3] border-2 border-[var(--ink)] font-mono text-xs sm:text-sm overflow-x-auto shadow-[3px_3px_0_var(--ink)]">
                    {project.asciiArt}
                  </pre>

                  <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-faint)]">
                    <span>EMBEDDED EMULATOR READY</span>
                    <button
                      type="button"
                      onClick={() => setProjectView(project.id, 'folio')}
                      className="underline text-[var(--vintage-teal)] hover:text-[var(--ink)]"
                    >
                      ← Return to Narrative Folio
                    </button>
                  </div>
                </div>
              ) : (
                /* Mode 1: Narrative Editorial Folio */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start animate-in fade-in duration-200">
                  {/* Screenshot in Etched Frame */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="border-2 border-[var(--ink)] p-2 bg-[var(--bg-card-alt)] shadow-[2px_2px_0_var(--ink)]">
                      <div className="relative aspect-[16/10] overflow-hidden border border-[var(--ink)] bg-[var(--bg-surface)]">
                        <SkeletonImage
                          src={project.image}
                          alt={`${project.title} preview`}
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover filter contrast-[1.05] sepia-[0.12]"
                          loading="lazy"
                        />
                        <div className="absolute top-2 left-2 bg-[var(--ink)] text-[var(--bg-surface)] px-2 py-0.5 text-[0.6rem] font-mono uppercase tracking-widest">
                          FIG. {idx + 3} · SCHEMATIC
                        </div>
                      </div>
                    </div>

                    {/* Handwritten margin annotation */}
                    <div className="px-1 text-center sm:text-left">
                      <span className="handwritten-annotation text-sm text-[var(--vintage-terracotta)]">
                        {project.handwrittenNote}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Description & Technical Specification Table */}
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-tight">
                        {project.title}
                      </h3>
                      <p className="font-editorial-body text-base italic text-[var(--ink-light)] mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[0.95rem] text-[var(--ink-light)] leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Technical Specification Matrix */}
                    <div className="border border-[var(--ink-rule)] bg-[var(--bg-surface)] p-3 rounded-sm">
                      <div className="font-poster text-[0.68rem] tracking-[0.16em] uppercase text-[var(--ink-faint)] mb-2 font-bold">
                        SPECIFICATION RUBRIC
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                        {project.specs.map((spec, sIdx) => (
                          <div key={sIdx} className="space-y-0.5">
                            <span className="block font-mono text-[0.65rem] text-[var(--ink-faint)] uppercase">
                              {spec.label}
                            </span>
                            <span className="font-serif font-bold text-[var(--ink)] text-[0.8rem] block leading-tight">
                              {spec.val}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-[0.7rem] px-2 py-0.5 border border-[var(--ink-rule)] bg-[var(--bg-card)] text-[var(--ink-light)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Link Dispatches */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vintage-btn text-xs py-1.5 px-3.5"
                      >
                        <GithubIcon size={14} />
                        <span>Inspect Repository</span>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vintage-btn vintage-btn-primary text-xs py-1.5 px-3.5"
                      >
                        <ExternalLink size={14} />
                        <span>View Live Prototype</span>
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
