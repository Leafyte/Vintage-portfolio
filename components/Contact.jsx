'use client';

import { useState } from 'react';
import { Mail, ArrowRight, Copy, Check, FileText, Send, Sparkles, MapPin, Clock } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from '@/components/Icons';

const EMAIL = 'karthikm12790@gmail.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const temp = document.createElement('textarea');
        temp.value = EMAIL;
        temp.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      setCopied(true);
    } catch { }
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="contact" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            FOLIO X &nbsp;·&nbsp; POST &amp; TELEGRAPH BUREAU
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">X.</span>
            <span>Dispatch &amp; Enquiries</span>
          </h2>
          <p className="editorial-section-sub">
            Direct correspondence for research collaborations, engineering fellowships, and software initiatives.
          </p>
        </div>
      </div>

      {/* 1930s WPA Poster Composition Container */}
      <div className="border-4 border-[var(--ink)] bg-[var(--bg-card)] p-6 sm:p-10 shadow-[6px_8px_0_var(--ink)] relative overflow-hidden">
        {/* Subtle Decorative Background Stamp Accent */}
        <div className="absolute -right-8 -bottom-8 pointer-events-none opacity-5 hidden sm:block">
          <div className="w-64 h-64 border-8 border-[var(--ink)] rounded-full flex items-center justify-center font-poster text-4xl">
            MMXXVI
          </div>
        </div>

        {/* Vintage Poster Header Banner */}
        <div className="text-center pb-6 border-b-2 border-double border-[var(--ink)] space-y-1">
          <div className="inline-block bg-[var(--vintage-teal)] text-white text-[0.72rem] font-poster uppercase tracking-[0.25em] px-3 py-1 font-bold">
            OPEN CORRESPONDENCE BUREAU
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--ink)] tracking-tight pt-2">
            Let&apos;s Build Something Enduring.
          </h3>
          <p className="font-editorial-body text-lg italic text-[var(--ink-light)] max-w-xl mx-auto">
            Available for technical research collaborations, high-concurrency systems, and engineering internships.
          </p>
        </div>

        {/* Poster Middle Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-center">
          {/* Left Column: Direct Transmission Desk */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm sm:text-base text-[var(--ink-light)] font-sans leading-relaxed">
              Whether you wish to discuss <strong>offline edge AI architectures</strong>, explore a backend
              engineering challenge, or collaborate on a meaningful open-source initiative, my inbox is
              always open.
            </p>

            {/* Email Box styled like an Official Telegraph Dispatch Box */}
            <div className="border-2 border-[var(--ink)] bg-[var(--bg-surface)] p-4 shadow-[3px_3px_0_var(--ink)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-[var(--ink)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--vintage-teal)] shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block font-mono text-[0.65rem] uppercase tracking-widest text-[var(--ink-faint)]">
                    PRIMARY DISPATCH ADDRESS
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-mono text-sm sm:text-base font-bold text-[var(--ink)] hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="vintage-btn text-xs py-2 px-3 sm:self-center"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span>Copied to Slate</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Dispatch Telemetry: Cadence & Response */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[var(--ink-light)]">
              <div className="flex items-center gap-2 border border-[var(--ink-rule)] p-2.5 bg-[var(--bg-surface)]">
                <Clock size={15} className="text-[var(--vintage-orange)]" />
                <span>Responses typically dispatched within 24–48 hours.</span>
              </div>
              <div className="flex items-center gap-2 border border-[var(--ink-rule)] p-2.5 bg-[var(--bg-surface)]">
                <MapPin size={15} className="text-[var(--vintage-teal)]" />
                <span>Stationed in Mysuru, Karnataka (IST GMT+5:30).</span>
              </div>
            </div>
          </div>

          {/* Right Column: Poster Stamp Channels & Action Plate */}
          <div className="lg:col-span-5 space-y-3">
            <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-4 space-y-2.5">
              <span className="font-poster text-[0.7rem] uppercase tracking-[0.18em] text-[var(--ink-faint)] font-bold block mb-2">
                VERIFIED PROFESSIONAL CHANNELS
              </span>

              <a
                href="https://github.com/leafyte"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[var(--ink)] bg-[var(--bg-card)] hover:bg-[var(--ink)] hover:text-white transition-all text-xs font-poster uppercase tracking-wider text-[var(--ink)] shadow-[1px_1px_0_var(--ink)] group"
              >
                <div className="flex items-center gap-2.5">
                  <GithubIcon size={16} />
                  <span>GitHub Repository Folio</span>
                </div>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://linkedin.com/in/karthikm127"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[var(--ink)] bg-[var(--bg-card)] hover:bg-[var(--ink)] hover:text-white transition-all text-xs font-poster uppercase tracking-wider text-[var(--ink)] shadow-[1px_1px_0_var(--ink)] group"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedinIcon size={16} />
                  <span>LinkedIn Network Dispatch</span>
                </div>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://leetcode.com/u/Karthik12790/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[var(--ink)] bg-[var(--bg-card)] hover:bg-[var(--ink)] hover:text-white transition-all text-xs font-poster uppercase tracking-wider text-[var(--ink)] shadow-[1px_1px_0_var(--ink)] group"
              >
                <div className="flex items-center gap-2.5">
                  <LeetcodeIcon size={16} />
                  <span>LeetCode Problem Solving Ledger</span>
                </div>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 border border-[var(--ink)] bg-[var(--vintage-teal)] text-white hover:bg-[var(--vintage-teal-light)] transition-all text-xs font-poster uppercase tracking-wider shadow-[1px_1px_0_var(--ink)] group"
              >
                <div className="flex items-center gap-2.5">
                  <FileText size={16} />
                  <span>Complete Curated Resume (PDF)</span>
                </div>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Vintage Poster Footer & Memorable Closing Statement */}
        <div className="mt-8 pt-6 border-t-2 border-[var(--ink)] text-center space-y-2">
          <p className="font-editorial-body text-xl italic text-[var(--ink)]">
            &ldquo;Crafted with ink, code, and curiosity &mdash; Designed to endure beyond trends.&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[0.68rem] font-poster tracking-[0.2em] uppercase text-[var(--ink-faint)]">
            <span>KARTHIK M. &bull; MYSURU, KARNATAKA</span>
            <span>&bull;</span>
            <span>PUBLISHED ANNO DOMINI MMXXVI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
