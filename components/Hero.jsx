'use client';

import Image from 'next/image';
import { Download, ArrowRight, Compass, Sparkles, ScrollText, Mail } from 'lucide-react';
import { playSwitchSound, playStampSound } from '@/lib/sound';
import SkeletonImage from '@/components/SkeletonImage';

export default function Hero() {
  return (
    <section id="hero" className="content-section pt-2 md:pt-6">
      {/* Editorial Folio Masthead */}
      <div className="border-b-2 border-double border-[var(--ink)] pb-3 mb-6">
        <div className="flex flex-wrap items-center justify-between text-xs font-poster tracking-[0.2em] uppercase text-[var(--ink-light)] gap-2">
          <div className="flex items-center gap-3">
            <span className="bg-[var(--vintage-teal)] text-white px-2 py-0.5 rounded-sm font-bold">
              EDITION 2026
            </span>
            <span>ENGINEERING PORTFOLIO · KARTHIK M.</span>
          </div>
          <div className="flex items-center gap-4 text-[var(--ink-faint)] font-mono text-[0.72rem]">
            <span>LOCATION: MYSURU, IN</span>
            <span>12.3052° N, 76.6552° E</span>
          </div>
        </div>
      </div>

      {/* Hero Layout: Editorial Asymmetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Typography & Story */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="plate-badge plate-badge-orange">
                FIELD RESEARCHER &amp; BUILDER
              </span>
              <span className="font-note text-[var(--vintage-terracotta)] text-lg">
                ↳ notes from the lab
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--ink)] leading-[1.08]">
              Karthik M.
            </h1>

            <p className="font-poster text-lg sm:text-xl uppercase tracking-[0.14em] text-[var(--vintage-teal)] font-semibold">
              Computer Science Engineer &nbsp;·&nbsp; Edge AI &nbsp;·&nbsp; FinTech
            </p>
          </div>

          <div className="relative pl-5 border-l-2 border-[var(--vintage-orange)] py-1">
            <p className="font-editorial-body text-xl sm:text-2xl text-[var(--ink)] leading-relaxed italic">
              &ldquo;Investigating the intersection where intelligent algorithms meet physical constraints — crafting fully offline reasoning architectures, high-leverage software, and honest technology.&rdquo;
            </p>
          </div>

          <p className="text-sm sm:text-base text-[var(--ink-light)] leading-relaxed font-sans max-w-xl">
            Currently an engineering scholar at Vidyavardhaka College of Engineering, Mysuru.
            Published author at <strong>ICIDTSM 2026, IIT Madras</strong> for offline contextual AI on Raspberry Pi,
            and National Finalist in the <strong>Smart India Hackathon</strong>.
          </p>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download="Karthik_Resume.pdf"
              onClick={playSwitchSound}
              className="vintage-btn vintage-btn-primary"
              id="hero-download-resume"
            >
              <Download size={15} />
              <span>Download Resume</span>
            </a>
            <a
              href="#projects"
              onClick={playSwitchSound}
              className="vintage-btn"
              id="hero-view-works"
            >
              <span>View Projects</span>
              <ArrowRight size={14} />
            </a>
            <a
              href="#contact"
              onClick={playSwitchSound}
              className="vintage-btn vintage-btn-accent"
              id="hero-contact-me"
            >
              <Mail size={14} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Quick Jump Links */}
          <div className="pt-4 border-t border-[var(--ink-rule)] flex flex-wrap items-center gap-4 text-xs font-poster tracking-[0.14em] uppercase text-[var(--ink-light)]">
            <span className="text-[var(--ink-faint)]">Sections:</span>
            <a href="#about" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              01. About
            </a>
            <a href="#projects" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              02. Projects
            </a>
            <a href="#research" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              03. Research
            </a>
            <a href="#skills" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              04. Skills
            </a>
            <a href="#contact" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              05. Contact
            </a>
          </div>
        </div>

        {/* Right Column: Visual Centerpiece (Vintage Illustrated Folio) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Handwritten margin annotation at the top */}
            <div className="absolute -top-7 -left-3 z-10 hidden sm:block">
              <span className="handwritten-annotation text-[var(--vintage-terracotta)] text-base font-bold bg-[var(--bg-canvas)] px-2 py-0.5 border border-[var(--ink-rule)] shadow-sm">
                Fig. 1 — Watercolor study on rag paper ↗
              </span>
            </div>

            {/* Stamp Seal on Corner */}
            <div className="absolute -top-6 -right-4 z-20 hidden sm:flex">
              <div className="vintage-stamp-seal shadow-md bg-[var(--bg-card)]">
                <span className="text-[0.55rem] font-bold text-[var(--vintage-terracotta)] leading-tight">
                  APPROVED
                </span>
                <span className="text-[0.72rem] font-black text-[var(--vintage-terracotta)] my-0.5">
                  MMXXVI
                </span>
                <span className="text-[0.48rem] text-[var(--ink-faint)]">
                  MYSURU LABS
                </span>
              </div>
            </div>

            {/* Illustrated Artwork Frame */}
            <div className="journal-card corner-brackets p-3 bg-[var(--bg-card)]">
              <div className="border border-[var(--ink)] p-2 bg-[var(--bg-card-alt)]">
                {/* Main Watercolor Painting */}
                <div className="relative aspect-[4/5] overflow-hidden border border-[var(--ink)] watercolor-wash-overlay">
                  <SkeletonImage
                    src="/images/vintage/watercolor_abstract.webp"
                    alt="Early 20th-century expressive watercolor illustration with pigment bleeding and ink hatching"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover filter contrast-[1.06] saturate-[1.12]"
                    loading="eager"
                  />
                  {/* Subtle Inlaid Architectural Pen Sketch Vignette */}
                  <div className="absolute bottom-3 right-3 w-28 sm:w-36 aspect-square border-2 border-[var(--ink)] shadow-md bg-[var(--bg-card)] p-1 overflow-hidden group">
                    <SkeletonImage
                      src="/images/vintage/sketch_arch.webp"
                      alt="Hand-drawn architectural ink sketch"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover filter sepia-[0.25]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-[var(--ink)]/80 text-[var(--bg-surface)] text-[0.55rem] font-mono text-center py-0.5">
                      SKETCH NO. 4
                    </div>
                  </div>
                </div>

                {/* Plate Caption Bar */}
                <div className="pt-2.5 pb-1 px-1 flex items-center justify-between text-xs border-t border-[var(--ink-rule)] mt-2">
                  <span className="font-poster text-[0.72rem] tracking-[0.15em] uppercase text-[var(--ink)] font-semibold">
                    PLATE I &nbsp;·&nbsp; TRANSLUCENT WASH &amp; INK
                  </span>
                  <span className="font-mono text-[0.68rem] text-[var(--vintage-orange)]">
                    MYSURU SURVEY
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom handwritten footnote */}
            <div className="mt-3 text-right hidden sm:block">
              <span className="handwritten-annotation text-[var(--vintage-olive)] text-sm">
                “Consistent effort compounds into extraordinary results.” — K.M.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
