'use client';

import { FileText, ExternalLink, ArrowRight, Cpu, Activity } from 'lucide-react';
import SkeletonImage from '@/components/SkeletonImage';

export default function Research() {
  return (
    <section id="research" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            04 &nbsp;&middot;&nbsp; Published Paper
          </span>
          <h2 className="editorial-section-title">
            <span>Research</span>
          </h2>
          <p className="editorial-section-sub">
            Peer-reviewed work and benchmarks on offline Edge AI architectures.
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

      {/* Main Research Card */}
      <div className="journal-card corner-brackets p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between pb-4 mb-6 border-b border-[var(--ink-rule)] gap-2">
          <div className="flex items-center gap-3">
            <span className="plate-badge plate-badge-teal">
              Peer-Reviewed Publication
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--vintage-teal)] font-bold">
              ICIDTSM 2026 &middot; IIT Madras
            </span>
          </div>

          <div className="font-mono text-xs text-[var(--ink-faint)]">
            Conference: 20–22 July 2026
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="font-poster text-xs uppercase tracking-[0.14em] text-[var(--vintage-orange)] font-bold block mb-1">
                Edge Computing Architecture
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink)] leading-snug">
                A Hybrid Contextual Reasoning Architecture for Fully Offline Conversational AI on Resource-Constrained Edge Devices
              </h3>
              <p className="text-sm text-[var(--ink-light)] mt-2">
                By <strong>Karthik M</strong> et al. &nbsp;&middot;&nbsp; International Conference on Intelligent Devices, Technologies, and Systems Management (ICIDTSM 2026)
              </p>
            </div>

            {/* Abstract */}
            <div className="rounded-2xl border border-[var(--glass-border)] border-l-4 border-l-[var(--vintage-teal)] bg-[var(--bg-surface)]/80 p-4">
              <span className="font-poster text-[0.7rem] tracking-[0.14em] uppercase text-[var(--vintage-teal)] font-bold block mb-1.5">
                Abstract
              </span>
              <p className="text-sm text-[var(--ink-light)] leading-relaxed font-sans">
                Running conversational AI on low-power hardware often leads to context loss and slow
                responses. We present a hybrid contextual reasoning pipeline that runs completely offline
                on ARM hardware. By pairing a 4-bit quantized TinyLlama model with a local SQLite vector
                buffer and temporal decay pruning, the system preserves multi-turn context with zero
                internet access.
              </p>
            </div>

            {/* Inference Pipeline Steps */}
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-card-alt)]/65 p-4">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[var(--ink-rule)] text-xs font-poster tracking-wider uppercase text-[var(--ink)]">
                <span>Offline Inference Pipeline</span>
                <span className="font-mono text-[var(--vintage-terracotta)] text-[0.7rem]">
                  Latency &le; 1.82s
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-center text-xs">
                <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/90 p-3 shadow-sm">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-teal)] uppercase font-bold">
                    Step 1
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    User Prompt
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    Tokenizer &amp; Intent
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/90 p-3 shadow-sm">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-orange)] uppercase font-bold">
                    Step 2
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    Vector Buffer
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    Context Pruning
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/90 p-3 shadow-sm">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-indigo)] uppercase font-bold">
                    Step 3
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    Quantized LLM
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    TinyLlama 1.1B (Q4)
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/90 p-3 shadow-sm">
                  <div className="font-mono text-[0.65rem] text-[var(--vintage-olive)] uppercase font-bold">
                    Step 4
                  </div>
                  <div className="font-serif font-bold text-[var(--ink)] text-xs mt-0.5">
                    Local Output
                  </div>
                  <div className="text-[0.68rem] text-[var(--ink-faint)] mt-1">
                    100% Offline Reply
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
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
              <a href="#projects" className="vintage-btn text-xs py-2 px-4">
                <Cpu size={14} />
                <span>See PRISM Project</span>
                <ArrowRight size={12} />
              </a>
            </div>
          </div>

          {/* Right Column: Preview & Benchmarks */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-[var(--glass-border)] p-2.5 bg-[var(--bg-card-alt)]/70 shadow-sm">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]">
                <SkeletonImage
                  src="/images/paper_thumb.webp"
                  alt="ICIDTSM 2026 research paper preview"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 right-2.5 z-10 bg-[var(--vintage-teal)] text-white text-[0.62rem] font-mono px-2.5 py-0.5 rounded-full font-bold uppercase shadow-sm">
                  IIT Madras 2026
                </div>
              </div>
              <div className="pt-2 pb-0.5 text-center">
                <span className="font-sans text-xs font-semibold text-[var(--ink-light)]">
                  Paper Preview
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 p-4 space-y-3">
              <div className="flex items-center gap-2 border-b border-[var(--ink-rule)] pb-2">
                <Activity size={16} className="text-[var(--vintage-teal)]" />
                <span className="font-poster text-xs uppercase tracking-[0.12em] text-[var(--ink)] font-bold">
                  Key Results
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-light)] font-sans">Multi-turn Accuracy</span>
                  <span className="font-mono font-bold text-[var(--vintage-teal)] text-sm">
                    0.884 (+22.6%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-card-alt)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--vintage-teal)] w-[88.4%]" />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[var(--ink-light)] font-sans">Response Latency</span>
                  <span className="font-mono font-bold text-[var(--vintage-orange)] text-sm">
                    1.82 s / turn
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-card-alt)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--vintage-orange)] w-[72%]" />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[var(--ink-light)] font-sans">RAM Usage</span>
                  <span className="font-mono font-bold text-[var(--vintage-indigo)] text-sm">
                    &lt; 920 MB
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-card-alt)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--vintage-indigo)] w-[45%]" />
                </div>
              </div>

              <div className="pt-2.5 border-t border-[var(--ink-rule)]">
                <span className="font-poster text-[0.65rem] tracking-[0.12em] uppercase text-[var(--ink-faint)] block mb-2">
                  Research Topics
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['Edge AI', 'Quantization', 'Local RAG', 'Offline NLP', 'Embedded Systems'].map((item, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[0.68rem] px-2.5 py-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--glass-border)] text-[var(--ink-light)]"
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
