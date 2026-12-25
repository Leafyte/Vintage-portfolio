'use client';

import { Briefcase, GraduationCap } from 'lucide-react';
import SkeletonImage from '@/components/SkeletonImage';

export default function ExperienceEducation() {
  return (
    <section id="experience" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            06 &nbsp;&middot;&nbsp; Background &amp; Credentials
          </span>
          <h2 className="editorial-section-title">
            <span>Experience &amp; Education</span>
          </h2>
          <p className="editorial-section-sub">
            Applied research work and Computer Science degree progress.
          </p>
        </div>
      </div>

      {/* Two-Column Smooth Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
        {/* Left Column: Research Experience */}
        <div className="journal-card corner-brackets p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-[var(--ink-rule)] gap-2">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-[var(--vintage-teal)]" />
                <span className="font-sans text-xs uppercase tracking-wider font-bold text-[var(--ink)]">
                  Research Experience
                </span>
              </div>
              <span className="plate-badge plate-badge-teal">
                Jan 2026 &mdash; Present
              </span>
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-card-alt)] p-1.5 flex-shrink-0 shadow-sm">
                <SkeletonImage
                  src="/images/vvce_logo.webp"
                  alt="VVCE Logo"
                  wrapperClassName="w-full h-full rounded-xl"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                  Research Intern (College Project)
                </h3>
                <p className="text-sm text-[var(--vintage-teal)] font-medium">
                  Vidyavardhaka College of Engineering &middot; Mysuru
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--ink-light)] font-sans">
              <li className="flex items-start gap-2">
                <span className="text-[var(--vintage-teal)] font-bold mt-0.5">&bull;</span>
                <span>
                  Built <strong>PRISM</strong>, a fully offline conversational AI assistant deployed on low-power ARM hardware (Raspberry Pi 4B).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--vintage-teal)] font-bold mt-0.5">&bull;</span>
                <span>
                  Designed a hybrid retrieval and reasoning pipeline using quantized TinyLlama 1.1B with local SQLite vector storage.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--vintage-teal)] font-bold mt-0.5">&bull;</span>
                <span>
                  Achieved <strong>0.884 multi-turn accuracy</strong> (+22.6% over baseline) with zero internet dependency.
                </span>
              </li>
            </ul>

            <div className="mt-5 pt-3.5 border-t border-[var(--ink-rule)]">
              <span className="font-poster text-[0.68rem] tracking-[0.12em] uppercase text-[var(--ink-faint)] block mb-2">
                Tech Used
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'Ollama', 'TinyLlama', 'SQLite', 'Raspberry Pi 4B', 'Linux'].map((t, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs px-2.5 py-0.5 rounded-full border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 text-[var(--ink)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--ink-rule)] flex items-center justify-between text-xs text-[var(--ink-faint)]">
            <span>Peer-Reviewed Work</span>
            <span>ICIDTSM 2026</span>
          </div>
        </div>

        {/* Right Column: Education */}
        <div className="journal-card corner-brackets p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-[var(--ink-rule)] gap-2">
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-[var(--vintage-orange)]" />
                <span className="font-sans text-xs uppercase tracking-wider font-bold text-[var(--ink)]">
                  Education
                </span>
              </div>
              <span className="plate-badge plate-badge-orange">
                Sep 2024 &mdash; Oct 2028
              </span>
            </div>

            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-card-alt)] p-1.5 flex-shrink-0 shadow-sm">
                <SkeletonImage
                  src="/images/vvce_logo.webp"
                  alt="VVCE Logo"
                  wrapperClassName="w-full h-full rounded-xl"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                  Vidyavardhaka College of Engineering
                </h3>
                <p className="text-sm text-[var(--vintage-orange)] font-medium">
                  B.E. in Computer Science &amp; Engineering &middot; Mysuru
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[var(--ink-light)] font-sans">
              <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                    Current CGPA
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--ink)]">
                    8.51 / 10.0
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-card-alt)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--vintage-orange)] w-[85.1%]" />
                </div>
              </div>

              <div>
                <span className="font-poster text-[0.7rem] uppercase tracking-wider text-[var(--ink-faint)] block mb-1.5">
                  Core Coursework
                </span>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-light)]">
                  Data Structures &amp; Algorithms &middot; Database Management Systems &middot; Operating Systems &middot; Computer Networks &middot; Software Engineering &middot; Artificial Intelligence &amp; Machine Learning &middot; Cryptography
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--ink-rule)] flex items-center justify-between text-xs text-[var(--ink-faint)]">
            <span>Affiliated to VTU, Belagavi</span>
            <span>5th Semester</span>
          </div>
        </div>
      </div>
    </section>
  );
}
