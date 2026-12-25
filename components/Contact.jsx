'use client';

import { useState } from 'react';
import { Mail, ArrowRight, Copy, Check, FileText, MapPin, Clock } from 'lucide-react';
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
    } catch {}
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="contact" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            10 &nbsp;&middot;&nbsp; Get in Touch
          </span>
          <h2 className="editorial-section-title">
            <span>Contact</span>
          </h2>
          <p className="editorial-section-sub">
            Reach out for internships, research collaborations, or engineering projects.
          </p>
        </div>
      </div>

      {/* Smooth Frosted Glass Contact Card */}
      <div className="journal-card corner-brackets p-6 sm:p-10 relative overflow-hidden">
        <div className="text-center pb-6 border-b border-[var(--ink-rule)] space-y-2">
          <div className="inline-block bg-[var(--vintage-teal)] text-white text-xs font-poster uppercase tracking-[0.18em] px-4 py-1 rounded-full font-bold">
            Open to Opportunities
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--ink)] tracking-tight pt-1">
            Let&apos;s Build Something Great.
          </h3>
          <p className="text-base text-[var(--ink-light)] max-w-xl mx-auto">
            Available for software engineering internships, AI research collaborations, and backend projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-7 items-center">
          {/* Left Column: Email & Response Info */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm sm:text-base text-[var(--ink-light)] font-sans leading-relaxed">
              Whether you want to talk about <strong>offline Edge AI</strong>, backend engineering, or a
              potential internship role, feel free to send an email anytime.
            </p>

            {/* Smooth Email Box */}
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full border border-[var(--glass-border)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--vintage-teal)] shadow-sm flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block font-mono text-[0.65rem] uppercase tracking-wider text-[var(--ink-faint)]">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-mono text-sm sm:text-base font-bold text-[var(--ink)] hover:text-[var(--vintage-teal)] transition-colors"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="vintage-btn text-xs py-2 px-4 sm:self-center"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[var(--ink-light)]">
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--glass-border)] p-3 bg-[var(--bg-surface)]/75">
                <Clock size={15} className="text-[var(--vintage-orange)] flex-shrink-0" />
                <span>Usually replies within 24–48 hours.</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--glass-border)] p-3 bg-[var(--bg-surface)]/75">
                <MapPin size={15} className="text-[var(--vintage-teal)] flex-shrink-0" />
                <span>Based in Mysuru, India (IST GMT+5:30).</span>
              </div>
            </div>
          </div>

          {/* Right Column: Social & Resume Links */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-4 space-y-2.5">
              <span className="font-poster text-xs uppercase tracking-[0.14em] text-[var(--ink-faint)] font-bold block mb-2 px-1">
                Links &amp; Profiles
              </span>

              <a
                href="https://github.com/leafyte"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-card)]/90 hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all text-xs font-sans font-semibold text-[var(--ink)] shadow-sm group"
              >
                <div className="flex items-center gap-2.5">
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </div>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://linkedin.com/in/karthikm127"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-card)]/90 hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all text-xs font-sans font-semibold text-[var(--ink)] shadow-sm group"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </div>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://leetcode.com/u/Karthik12790/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-card)]/90 hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-all text-xs font-sans font-semibold text-[var(--ink)] shadow-sm group"
              >
                <div className="flex items-center gap-2.5">
                  <LeetcodeIcon size={16} />
                  <span>LeetCode</span>
                </div>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-white/20 bg-[var(--vintage-teal)] text-white hover:bg-[var(--vintage-teal-light)] transition-all text-xs font-sans font-semibold shadow-sm group"
              >
                <div className="flex items-center gap-2.5">
                  <FileText size={16} />
                  <span>Download Resume (PDF)</span>
                </div>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
