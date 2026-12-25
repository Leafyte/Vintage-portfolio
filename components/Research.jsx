'use client';

import { BookOpen, FileText, ExternalLink, ArrowRight, Cpu, Database, Activity, CheckCircle2 } from 'lucide-react';
import SkeletonImage from '@/components/SkeletonImage';

export default function Research() {
  return (
    <section id="research" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            SECTION IV &nbsp;·&nbsp; PUBLISHED RESEARCH
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">IV.</span>
            <span>Research</span>
          </h2>
          <p className="editorial-section-sub">
            Published papers and benchmarks on offline Edge AI architectures.
          </p>
        </div>

        <a
          href="/papers/icidtsm-2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-header-link"
        >
          <span>Download Paper (PDF)</span>
          <ExternalLink size={14} />
        </a>
      </div>

      {/* Main Research Folio Card (Technical Notebook Aesthetic) */}
      <div className="journal-card corner-brackets p-6 sm:p-8 bg-[var(--bg-card)]">
        {/* Notebook Header Bar */}
        <div className="flex flex-wrap items-center justify-between pb-4 mb-6 border-b-2 border-dashed border-[var(--ink-rule)] gap-2">
          <div className="flex items-center gap-3">
            <span className="plate-badge plate-badge-teal">
              PEER-REVIEWED PUBLICATION
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--vintage-teal)] font-bold">
              ICIDTSM 2026 · IIT MADRAS
            </span>
          </div>

          <div className="font-mono text-xs text-[var(--ink-faint)]">
            CONFERENCE DATES: 20–22 JULY 2026
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Paper Identification & Technical Notebook Schema */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="font-poster text-xs uppercase tracking-[0.16em] text-[var(--vintage-orange)] font-bold block mb-1">
                TREATISE NO. 01 &nbsp;·&nbsp; EDGE COMPUTING ARCHITECTURE
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] leading-snug">
                A Hybrid Contextual Reasoning Architecture for Fully Offline Conversational AI on Resource-Constrained Edge Devices
              </h3>
              <p className="font-editorial-body text-base italic text-[var(--ink-light)] mt-1.5">
                Authored by <strong>Karthik M</strong> et al. &nbsp;·&nbsp; International Conference on Intelligent Devices, Technologies, and Systems Management (ICIDTSM 2026)
              </p>
            </div>

            {/* Abstract with Technical Notebook styling */}
            <div className="relative pl-4 border-l-2 border-[var(--vintage-teal)] bg-[var(--bg-surface)] p-3.5 shadow-sm">
              <span className="font-poster text-[0.68rem] tracking-[0.18em] uppercase text-[var(--vintage-teal)] font-bold block mb-1">
                ABSTRACT SYNOPSIS
              </span>
              <p className="text-sm text-[var(--ink-light)] leading-relaxed font-sans">
                Deploying conversational intelligence on resource-limited hardware has historically suffered
                from severe context degradation and high inference latency. We propose a hybrid contextual
                reasoning pipeline operating entirely air-gapped on low-power ARM architecture. By coupling
                a 4-bit quantized TinyLlama kernel with an embedded SQLite contextual vector buffer and
                temporal decay pruning, our system maintains multi-turn coherence with zero internet
                connectivity.
              </p>
            </div>

            {/* Technical Architecture Pipeline Drawing (Ink Schematic + Watercolor Wash Accents) */}
            <div className="border border-[var(--ink)] bg-[var(--bg-card-alt)] p-4 relative overflow-hidden">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[var(--ink-rule)] text-xs font-poster tracking-wider uppercase text-[var(--ink)]">
                <span>SCHEMATIC 4B · AIR-GAPPED INFERENCE PIPELINE</span>
                <span className="font-mono text-[var(--vintage-terracotta)] text-[0.65rem]">
                  LATENCY &le; 1.82s
                </span>
              </div>

              {/* Visual Flow diagram */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-2.5 shadow-[1px_1px_0_var(--ink)]">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-teal)] uppercase font-bold">
                    STEP I
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    User Prompt
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    Intent Normalizer &amp; Tokenizer
                  </div>
                </div>

                <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-2.5 shadow-[1px_1px_0_var(--ink)]">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-orange)] uppercase font-bold">
                    STEP II
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    Vector Buffer
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    Temporal Context Pruning
                  </div>
                </div>

                <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-2.5 shadow-[1px_1px_0_var(--ink)]">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-indigo)] uppercase font-bold">
                    STEP III
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    Quantized Core
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    TinyLlama 1.1B (Q4_K_M)
                  </div>
                </div>

                <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-2.5 shadow-[1px_1px_0_var(--ink)]">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-olive)] uppercase font-bold">
                    STEP IV
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    Local Synthesis
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    Zero Egress Output
                  </div>
                </div>
              </div>

              {/* Handwritten notebook annotation below schematic */}
              <div className="mt-3 text-right">
                <span className="handwritten-annotation text-xs sm:text-sm text-[var(--vintage-terracotta)]">
                  “Notice how memory overhead is capped under 950MB throughout multi-turn dialog ↗”
                </span>
              </div>
            </div>

            {/* Document Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/papers/icidtsm-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-btn vintage-btn-primary text-xs py-2 px-4"
              >
                <FileText size={14} />
                <span>Read Full Paper (PDF)</span>
                <ExternalLink size={12} />
              </a>
              <a
                href="#projects"
                className="vintage-btn text-xs py-2 px-4"
              >
                <Cpu size={14} />
                <span>Inspect PRISM Prototype</span>
                <ArrowRight size={12} />
              </a>
            </div>
          </div>

          {/* Right Column: Lab Bench Telemetry & Paper Artifact Card */}
          <div className="lg:col-span-4 space-y-5">
            {/* Paper Document Preview Thumbnail */}
            <div className="border-2 border-[var(--ink)] p-2 bg-[var(--bg-card-alt)] shadow-[3px_3px_0_var(--ink)]">
              <div className="relative aspect-[3/4] overflow-hidden border border-[var(--ink)] bg-[var(--bg-surface)]">
                <SkeletonImage
                  src="/images/paper_thumb.webp"
                  alt="ICIDTSM 2026 research paper preview"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover filter contrast-[1.08] sepia-[0.2]"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-[var(--vintage-teal)] text-white text-[0.6rem] font-mono px-2 py-0.5 font-bold uppercase">
                  IIT MADRAS 2026
                </div>
              </div>
              <div className="p-2 text-center">
                <span className="font-poster text-[0.72rem] tracking-[0.12em] uppercase text-[var(--ink)]">
                  PAPER PREVIEW
                </span>
              </div>
            </div>

            {/* Lab Bench Empirical Findings Card */}
            <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-4 space-y-3">
              <div className="flex items-center gap-2 border-b border-[var(--ink-rule)] pb-2">
                <Activity size={16} className="text-[var(--vintage-teal)]" />
                <span className="font-poster text-[0.75rem] uppercase tracking-[0.14em] text-[var(--ink)] font-bold">
                  EMPIRICAL FINDINGS
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-light)] font-sans">Multi-turn Context Score</span>
                  <span className="font-mono font-bold text-[var(--vintage-teal)] text-sm">
                    0.884 (+22.6%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[var(--bg-card-alt)] border border-[var(--ink-rule)]">
                  <div className="h-full bg-[var(--vintage-teal)] w-[88.4%]" />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[var(--ink-light)] font-sans">Inference Latency</span>
                  <span className="font-mono font-bold text-[var(--vintage-orange)] text-sm">
                    1.82 s / turn
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[var(--bg-card-alt)] border border-[var(--ink-rule)]">
                  <div className="h-full bg-[var(--vintage-orange)] w-[72%]" />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[var(--ink-light)] font-sans">RAM Footprint</span>
                  <span className="font-mono font-bold text-[var(--vintage-indigo)] text-sm">
                    &lt; 920 MB
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[var(--bg-card-alt)] border border-[var(--ink-rule)]">
                  <div className="h-full bg-[var(--vintage-indigo)] w-[45%]" />
                </div>
              </div>

              {/* Research Interests Tags */}
              <div className="pt-2 border-t border-[var(--ink-rule)]">
                <span className="font-poster text-[0.65rem] tracking-[0.12em] uppercase text-[var(--ink-faint)] block mb-1.5">
                  RESEARCH DOMAINS
                </span>
                <div className="flex flex-wrap gap-1">
                  {['Edge Intelligence', 'Quantization', 'Contextual Retrieval', 'Local NLP', 'Autonomous Systems'].map((item, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[0.65rem] px-1.5 py-0.5 bg-[var(--bg-card)] border border-[var(--ink-rule)] text-[var(--ink-light)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
