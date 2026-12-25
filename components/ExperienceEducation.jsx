'use client';

import { Briefcase, GraduationCap, ArrowRight, Calendar, MapPin, Award } from 'lucide-react';
import SkeletonImage from '@/components/SkeletonImage';

export default function ExperienceEducation() {
  return (
    <section id="experience" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            SECTION VI &nbsp;·&nbsp; WORK &amp; EDUCATION
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">VI.</span>
            <span>Experience &amp; Education</span>
          </h2>
          <p className="editorial-section-sub">
            Research experience, engineering work, and academic background.
          </p>
        </div>
      </div>

      {/* Two-Column Journal Spread Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Column: Applied Research Experience */}
        <div className="journal-card corner-brackets p-6 sm:p-7 bg-[var(--bg-card)] flex flex-col justify-between">
          <div>
            {/* Column Top Header */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)]">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-[var(--vintage-teal)]" />
                <span className="font-poster text-xs uppercase tracking-[0.15em] font-bold text-[var(--ink)]">
                  RESEARCH PRACTICE
                </span>
              </div>
              <span className="plate-badge plate-badge-teal">
                JAN 2026 &mdash; PRESENT
              </span>
            </div>

            {/* Institution / Role Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 border border-[var(--ink)] bg-[var(--bg-card-alt)] p-1 flex-shrink-0 shadow-[2px_2px_0_var(--ink)]">
                <SkeletonImage
                  src="/images/vvce_logo.webp"
                  alt="VVCE Logo"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-contain filter contrast-[1.05]"
                />
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                  Research Intern (College Project)
                </h3>
                <p className="font-editorial-body text-sm italic text-[var(--vintage-teal)] font-semibold">
                  Vidyavardhaka College of Engineering &bull; Mysuru
                </p>
              </div>
            </div>

            {/* Field Notes Bullet List */}
            <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--ink-light)] font-sans">
              <li className="flex items-start gap-2">
                <span className="text-[var(--vintage-teal)] font-bold mt-0.5">&bull;</span>
                <span>
                  Engineered <strong>PRISM</strong>, a fully offline conversational intelligence system deployed on low-power ARM architecture (Raspberry Pi 4B).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--vintage-teal)] font-bold mt-0.5">&bull;</span>
                <span>
                  Designed a hybrid retrieval and contextual reasoning pipeline utilizing quantized TinyLlama 1.1B paired with localized SQLite vector buffers.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--vintage-teal)] font-bold mt-0.5">&bull;</span>
                <span>
                  Demonstrated <strong>0.884 multi-turn contextual accuracy</strong> (a 22.6% increase over default baselines) with zero external network dependencies.
                </span>
              </li>
            </ul>

            {/* Technologies Catalog */}
            <div className="mt-4 pt-3 border-t border-[var(--ink-rule)]">
              <span className="font-poster text-[0.65rem] tracking-[0.14em] uppercase text-[var(--ink-faint)] block mb-1.5">
                TOOLING &amp; RUNTIMES:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'Ollama', 'TinyLlama', 'SQLite', 'Raspberry Pi 4B', 'Linux'].map((t, i) => (
                  <span
                    key={i}
                    className="font-mono text-[0.68rem] px-2 py-0.5 border border-[var(--ink-rule)] bg-[var(--bg-surface)] text-[var(--ink)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-dashed border-[var(--ink-rule)] flex items-center justify-between text-[0.65rem] font-mono text-[var(--ink-faint)]">
            <span>REGISTERED FOLIO: EXP-01</span>
            <span>PEER-REVIEWED CONTRIBUTION</span>
          </div>
        </div>

        {/* Right Column: Formal Academic Studies */}
        <div className="journal-card corner-brackets p-6 sm:p-7 bg-[var(--bg-card)] flex flex-col justify-between">
          <div>
            {/* Column Top Header */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)]">
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-[var(--vintage-orange)]" />
                <span className="font-poster text-xs uppercase tracking-[0.15em] font-bold text-[var(--ink)]">
                  FORMAL ACADEMIA
                </span>
              </div>
              <span className="plate-badge plate-badge-orange">
                SEP 2024 &mdash; OCT 2028
              </span>
            </div>

            {/* College & Degree Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 border border-[var(--ink)] bg-[var(--bg-card-alt)] p-1 flex-shrink-0 shadow-[2px_2px_0_var(--ink)]">
                <SkeletonImage
                  src="/images/vvce_logo.webp"
                  alt="VVCE College Logo"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-contain filter contrast-[1.05]"
                />
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                  Vidyavardhaka College of Engineering
                </h3>
                <p className="font-editorial-body text-sm italic text-[var(--vintage-orange)] font-semibold">
                  B.E. in Computer Science and Engineering &bull; Mysuru
                </p>
              </div>
            </div>

            {/* Academic Standings & Highlights */}
            <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-light)] font-sans">
              <div className="border border-[var(--ink-rule)] bg-[var(--bg-surface)] p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)]">
                    CUMULATIVE GRADE POINT AVERAGE
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--ink)]">
                    8.51 / 10.0
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[var(--bg-card-alt)] border border-[var(--ink-rule)]">
                  <div className="h-full bg-[var(--vintage-orange)] w-[85.1%]" />
                </div>
              </div>

              <div>
                <span className="font-poster text-[0.68rem] uppercase tracking-wider text-[var(--ink-faint)] block mb-1.5">
                  CORE CURRICULUM DISCIPLINE:
                </span>
                <p className="text-xs leading-relaxed text-[var(--ink-light)] font-mono">
                  Data Structures &amp; Algorithms (DSA) &bull; Database Management Systems (DBMS) &bull; Operating Systems &bull; Computer Networks &bull; Software Engineering &bull; Artificial Intelligence &amp; Machine Learning &bull; Applied Cryptography
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-dashed border-[var(--ink-rule)] flex items-center justify-between text-[0.65rem] font-mono text-[var(--ink-faint)]">
            <span>AFFILIATED TO VTU, BELAGAVI</span>
            <span>CURRENT CADENCE: 5TH SEMESTER</span>
          </div>
        </div>

      </div>
    </section>
  );
}
