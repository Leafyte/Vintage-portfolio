'use client';

import { ArrowRight, MapPin, GraduationCap, Briefcase, Mail, FileText, Compass, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon, LeetcodeIcon } from '@/components/Icons';
import SkeletonImage from '@/components/SkeletonImage';

export default function About() {
  return (
    <section id="about" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            SECTION II &nbsp;·&nbsp; BIOGRAPHY &amp; PROFILE
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">II.</span>
            <span>About Me</span>
          </h2>
          <p className="editorial-section-sub">
            A quick look at my background, education, and software engineering work.
          </p>
        </div>

        <a href="#contact" className="editorial-header-link">
          <span>Contact Me</span>
          <ArrowRight size={14} />
        </a>
      </div>

      {/* Journal Page Main Folio Card */}
      <div className="journal-card corner-brackets p-6 sm:p-8 bg-[var(--bg-card)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Portrait & Architectural Sketch Doublet */}
          <div className="lg:col-span-5 space-y-6">
            {/* Karthik Portrait in Antique Engraving Frame */}
            <div className="relative border-2 border-[var(--ink)] p-2.5 bg-[var(--bg-card-alt)] shadow-sm">
              <div className="relative aspect-square overflow-hidden border border-[var(--ink)] bg-[var(--bg-surface)]">
                <SkeletonImage
                  src="/images/about_pfp.webp"
                  alt="Portrait of Karthik M"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover filter contrast-[1.08] sepia-[0.18]"
                  width={340}
                  height={340}
                />
                <div className="absolute top-2 left-2 bg-[var(--ink)] text-[var(--bg-surface)] px-2 py-0.5 text-[0.62rem] font-mono uppercase tracking-widest">
                  FIG. 2 · PORTRAIT
                </div>
              </div>
              <div className="mt-2 text-center">
                <span className="font-poster text-[0.75rem] uppercase tracking-[0.18em] text-[var(--ink)]">
                  KARTHIK M. &nbsp;·&nbsp; MYSURU, 2026
                </span>
              </div>
            </div>

            {/* Travel Journal Architectural Sketch Element */}
            <div className="border border-[var(--ink)] p-2 bg-[var(--bg-card-alt)] relative">
              <div className="relative aspect-[16/10] overflow-hidden border border-[var(--ink-rule)]">
                <SkeletonImage
                  src="/images/vintage/sketch_chalet.webp"
                  alt="Traditional 19th-century alpine chalet architectural sketch on parchment"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover filter contrast-[1.05]"
                />
                <div className="absolute bottom-1 right-2 bg-[var(--bg-card)]/90 px-1.5 py-0.5 border border-[var(--ink)] text-[0.6rem] font-mono text-[var(--ink)]">
                  SKETCH NO. 13
                </div>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[0.68rem] font-editorial-body italic text-[var(--ink-light)]">
                <span>Hand-drawn architectural wash</span>
                <span className="text-[var(--vintage-terracotta)] font-bold">Plate No. 13</span>
              </div>
            </div>

            {/* Handwritten margin annotation */}
            <div className="text-center">
              <span className="handwritten-annotation text-base text-[var(--vintage-orange)]">
                “Building systems that endure, from edge silicon to human scale.”
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Field Badges */}
          <div className="lg:col-span-7 space-y-6">
            {/* Story with Drop-Cap Styling */}
            <div className="space-y-4 text-[var(--ink-light)] text-base sm:text-[1.05rem] leading-relaxed">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[var(--vintage-teal)] first-letter:leading-none">
                I am <strong>Karthik</strong>, an undergraduate engineer studying Computer Science at{' '}
                <strong>Vidyavardhaka College of Engineering, Mysuru</strong>. My work lives at the meeting
                place of machine intelligence, distributed systems, and real-world utility. I approach
                software not as ephemeral code, but as a discipline of precision craftsmanship.
              </p>

              <p>
                A core obsession of mine is <em>constrained intelligence</em>: how can we take complex,
                billion-parameter neural models and breathe them into low-power edge devices—like a 4GB
                Raspberry Pi—operating entirely offline with contextual retrieval and zero cloud reliance?
                This exploration resulted in my published work at <strong>ICIDTSM 2026, IIT Madras</strong>.
              </p>

              <p>
                Outside the laboratory, I participate actively in national hackathons (having been named a
                Finalist in the Smart India Hackathon for legal metrology automation), build backend services
                in Java and Python, and contribute to open-source software.
              </p>
            </div>

            {/* 4 Vintage Field Specimen Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-3 shadow-[2px_2px_0_var(--ink)]">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={15} className="text-[var(--vintage-teal)]" />
                  <span className="font-poster text-[0.72rem] tracking-[0.14em] uppercase text-[var(--vintage-teal)] font-bold">
                    STATION &amp; ZONE
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  Mysuru, Karnataka, India
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  IST (GMT +5:30)
                </div>
              </div>

              <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-3 shadow-[2px_2px_0_var(--ink)]">
                <div className="flex items-center gap-2 mb-1">
                  <GraduationCap size={15} className="text-[var(--vintage-orange)]" />
                  <span className="font-poster text-[0.72rem] tracking-[0.14em] uppercase text-[var(--vintage-orange)] font-bold">
                    ACADEMIC CADENCE
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  5th Semester CSE, VVCE
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  Cumulative CGPA: 8.51 / 10
                </div>
              </div>

              <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-3 shadow-[2px_2px_0_var(--ink)]">
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase size={15} className="text-[var(--vintage-indigo)]" />
                  <span className="font-poster text-[0.72rem] tracking-[0.14em] uppercase text-[var(--vintage-indigo)] font-bold">
                    AVAILABILITY
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  Internships &amp; Research
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  Summer / Autumn 2026 Fellowships
                </div>
              </div>

              <div className="border border-[var(--ink)] bg-[var(--bg-surface)] p-3 shadow-[2px_2px_0_var(--ink)]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--vintage-olive)] animate-pulse" />
                  <span className="font-poster text-[0.72rem] tracking-[0.14em] uppercase text-[var(--vintage-olive)] font-bold">
                    ACTIVE INQUIRY
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  Java High-Concurrency
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  Distributed Systems &amp; TinyML
                </div>
              </div>
            </div>

            {/* Social Corridors & Resume Row */}
            <div className="pt-4 border-t border-[var(--ink-rule)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/leafyte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-[var(--ink)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors shadow-[1px_1px_0_var(--ink)]"
                  aria-label="GitHub"
                  title="GitHub Profile"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/karthikm127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-[var(--ink)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors shadow-[1px_1px_0_var(--ink)]"
                  aria-label="LinkedIn"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href="https://twitter.com/leafyte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-[var(--ink)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors shadow-[1px_1px_0_var(--ink)]"
                  aria-label="X / Twitter"
                  title="X Profile"
                >
                  <XIcon size={14} />
                </a>
                <a
                  href="https://leetcode.com/u/Karthik12790/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-[var(--ink)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors shadow-[1px_1px_0_var(--ink)]"
                  aria-label="LeetCode"
                  title="LeetCode Problem Solver"
                >
                  <LeetcodeIcon size={16} />
                </a>
                <a
                  href="mailto:karthikm12790@gmail.com"
                  className="w-9 h-9 border border-[var(--ink)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-colors shadow-[1px_1px_0_var(--ink)]"
                  aria-label="Email"
                  title="Direct Email"
                >
                  <Mail size={16} />
                </a>
              </div>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-btn text-xs py-2 px-3.5"
              >
                <FileText size={14} />
                <span>Examine Resume (PDF)</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
