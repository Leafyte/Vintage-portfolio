'use client';

import { ArrowRight, MapPin, GraduationCap, Briefcase, Mail, FileText, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon, LeetcodeIcon } from '@/components/Icons';
import SkeletonImage from '@/components/SkeletonImage';

export default function About() {
  return (
    <section id="about" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            02 &nbsp;&middot;&nbsp; Background &amp; Profile
          </span>
          <h2 className="editorial-section-title">
            <span>About Me</span>
          </h2>
          <p className="editorial-section-sub">
            A quick look at my background, focus areas, and what I enjoy building.
          </p>
        </div>

        <a href="#contact" className="editorial-header-link">
          <span>Get in Touch</span>
          <ArrowRight size={14} />
        </a>
      </div>

      {/* Main About Glass Card */}
      <div className="journal-card corner-brackets p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-[var(--glass-border)] p-2.5 bg-[var(--bg-card-alt)]/70 shadow-md">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]">
                <SkeletonImage
                  src="/images/about_pfp.webp"
                  alt="Portrait of Karthik M"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover filter contrast-[1.04]"
                  width={340}
                  height={340}
                />
              </div>
              <div className="mt-2.5 mb-0.5 text-center">
                <span className="font-sans text-xs font-semibold tracking-wider uppercase text-[var(--ink-light)]">
                  Karthik M. &nbsp;&middot;&nbsp; Mysuru, India
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--glass-border)] p-2 bg-[var(--bg-card-alt)]/65">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--glass-border)]">
                <SkeletonImage
                  src="/images/vintage/sketch_chalet.webp"
                  alt="Architectural ink sketch"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover filter contrast-[1.04]"
                />
              </div>
              <div className="mt-2 px-1 flex items-center justify-between text-xs text-[var(--ink-faint)]">
                <span>Architectural Study</span>
                <span className="font-mono text-[var(--vintage-terracotta)]">Sketch</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Info Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-[var(--ink-light)] text-base leading-relaxed">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[var(--vintage-teal)] first-letter:leading-none">
                I am <strong>Karthik</strong>, a Computer Science undergraduate at{' '}
                <strong>Vidyavardhaka College of Engineering, Mysuru</strong>. My work focuses on
                practical machine learning, backend engineering, and systems that work reliably under
                real-world constraints.
              </p>

              <p>
                I am especially interested in <em>Edge AI</em> — running billion-parameter language models
                entirely offline on low-power hardware like a 4GB Raspberry Pi with local context
                retrieval and zero cloud dependency. That research led to my peer-reviewed paper at{' '}
                <strong>ICIDTSM 2026, IIT Madras</strong>.
              </p>

              <p>
                Beyond research, I compete in national hackathons (National Finalist in the Smart India
                Hackathon), build backend APIs in Java and Python, and contribute to open-source projects.
              </p>
            </div>

            {/* 4 Smooth Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-3.5 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={15} className="text-[var(--vintage-teal)]" />
                  <span className="font-poster text-[0.72rem] tracking-[0.12em] uppercase text-[var(--vintage-teal)] font-bold">
                    Location
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  Mysuru, Karnataka, India
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  IST (GMT +5:30)
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-3.5 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <GraduationCap size={15} className="text-[var(--vintage-orange)]" />
                  <span className="font-poster text-[0.72rem] tracking-[0.12em] uppercase text-[var(--vintage-orange)] font-bold">
                    Education
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  5th Semester CSE, VVCE
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  CGPA: 8.51 / 10
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-3.5 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase size={15} className="text-[var(--vintage-indigo)]" />
                  <span className="font-poster text-[0.72rem] tracking-[0.12em] uppercase text-[var(--vintage-indigo)] font-bold">
                    Availability
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  Internships &amp; Research
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  Summer / Fall 2026 Roles
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 p-3.5 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--vintage-olive)] animate-pulse" />
                  <span className="font-poster text-[0.72rem] tracking-[0.12em] uppercase text-[var(--vintage-olive)] font-bold">
                    Current Focus
                  </span>
                </div>
                <div className="font-serif text-sm font-bold text-[var(--ink)]">
                  High-Concurrency Java
                </div>
                <div className="font-mono text-xs text-[var(--ink-faint)]">
                  Distributed Systems &amp; TinyML
                </div>
              </div>
            </div>

            {/* Social Links & Resume */}
            <div className="pt-4 border-t border-[var(--ink-rule)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/leafyte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-colors shadow-sm"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/karthikm127"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-colors shadow-sm"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon size={16} />
                </a>
                <a
                  href="https://twitter.com/leafyte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-colors shadow-sm"
                  aria-label="X / Twitter"
                  title="X"
                >
                  <XIcon size={14} />
                </a>
                <a
                  href="https://leetcode.com/u/Karthik12790/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-colors shadow-sm"
                  aria-label="LeetCode"
                  title="LeetCode"
                >
                  <LeetcodeIcon size={16} />
                </a>
                <a
                  href="mailto:karthikm12790@gmail.com"
                  className="w-10 h-10 rounded-full border border-[var(--glass-border)] bg-[var(--bg-surface)]/85 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg-surface)] transition-colors shadow-sm"
                  aria-label="Email"
                  title="Email"
                >
                  <Mail size={16} />
                </a>
              </div>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-btn text-xs py-2 px-4"
              >
                <FileText size={14} />
                <span>View Resume (PDF)</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
