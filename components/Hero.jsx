'use client';

import Image from 'next/image';
import { Download, ArrowRight, Compass, Sparkles, ScrollText, Mail } from 'lucide-react';
import { playSwitchSound, playStampSound } from '@/lib/sound';
import GlassSurface, { GlassGroup } from '@/components/GlassSurface';

const HERO_GLASS = {
  tint: 'auto',
  tintOpacity: 0.7,
  frost: 10,
  refraction: 1,
  depth: 20,
  zoom: 1,
  dispersion: 0,
  shine: 1,
  lightAngle: 0,
  shadow: 0.5,
  saturation: 1,
  brightness: 1,
  elasticity: 1,
  followPointer: false,
};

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
            <span>FOLIO XXV · ARCHIVAL COMPENDIUM</span>
          </div>
          <div className="flex items-center gap-4 text-[var(--ink-faint)] font-mono text-[0.72rem]">
            <span>STATION: MYSURU, IN</span>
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

          {/* Action Row — Liquid Glass Action Group */}
          <div className="pt-2">
            <GlassGroup
              merge={16}
              refraction={HERO_GLASS.refraction}
              depth={HERO_GLASS.depth}
              zoom={HERO_GLASS.zoom}
              dispersion={HERO_GLASS.dispersion}
              frost={HERO_GLASS.frost}
              saturation={HERO_GLASS.saturation}
              brightness={HERO_GLASS.brightness}
              shine={HERO_GLASS.shine}
              lightAngle={HERO_GLASS.lightAngle}
              shadow={HERO_GLASS.shadow}
              followPointer={HERO_GLASS.followPointer}
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}
            >
              <GlassSurface width={196} height={50} borderRadius={25} {...HERO_GLASS}>
                <a
                  href="/resume.pdf"
                  download="Karthik_Resume.pdf"
                  onClick={playSwitchSound}
                  id="hero-download-resume"
                  className="w-full h-full flex items-center justify-center gap-2 font-poster text-[0.82rem] font-semibold uppercase tracking-[0.12em] no-underline"
                  style={{ color: 'inherit' }}
                >
                  <Download size={15} className="text-[var(--vintage-teal)]" />
                  <span>Download Resume</span>
                </a>
              </GlassSurface>

              <GlassSurface width={174} height={50} borderRadius={25} {...HERO_GLASS}>
                <a
                  href="#projects"
                  onClick={playSwitchSound}
                  id="hero-view-works"
                  className="w-full h-full flex items-center justify-center gap-2 font-poster text-[0.82rem] font-semibold uppercase tracking-[0.12em] no-underline"
                  style={{ color: 'inherit' }}
                >
                  <span>Examine Works</span>
                  <ArrowRight size={14} />
                </a>
              </GlassSurface>

              <GlassSurface width={166} height={50} borderRadius={25} {...HERO_GLASS}>
                <a
                  href="#contact"
                  onClick={playSwitchSound}
                  id="hero-contact-me"
                  className="w-full h-full flex items-center justify-center gap-2 font-poster text-[0.82rem] font-semibold uppercase tracking-[0.12em] no-underline"
                  style={{ color: 'inherit' }}
                >
                  <Mail size={14} className="text-[var(--vintage-orange)]" />
                  <span>Dispatch Note</span>
                </a>
              </GlassSurface>
            </GlassGroup>
          </div>

          {/* Quick Jump Links */}
          <div className="pt-4 border-t border-[var(--ink-rule)] flex flex-wrap items-center gap-4 text-xs font-poster tracking-[0.14em] uppercase text-[var(--ink-light)]">
            <span className="text-[var(--ink-faint)]">Exhibits:</span>
            <a href="#about" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              01. Journal
            </a>
            <a href="#projects" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              02. Apparatus
            </a>
            <a href="#research" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              03. Treatise
            </a>
            <a href="#skills" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              04. Crafts
            </a>
            <a href="#contact" onClick={playSwitchSound} className="hover:text-[var(--vintage-teal)] transition-colors underline decoration-dotted">
              05. Wire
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
              <div className="border border-[var(--glass-border)] rounded-[14px] p-2 bg-[var(--bg-card-alt)]/75">
                {/* Main Watercolor Painting */}
                <div className="relative aspect-[4/5] overflow-hidden border border-[var(--ink-rule)] rounded-[12px] watercolor-wash-overlay">
                  <img
                    src="/images/vintage/watercolor_abstract.jpg"
                    alt="Early 20th-century expressive watercolor illustration with pigment bleeding and ink hatching"
                    className="w-full h-full object-cover filter contrast-[1.06] saturate-[1.12]"
                    loading="eager"
                  />

                  {/* Optical Glass Overlay Pill — refracts the watercolor study directly beneath */}
                  <div className="absolute top-4 left-4 right-4 z-10 flex justify-start pointer-events-auto">
                    <GlassSurface
                      width={256}
                      height={44}
                      borderRadius={22}
                      {...HERO_GLASS}
                      style={{ maxWidth: '100%' }}
                    >
                      <div
                        className="flex items-center gap-2 px-3.5 font-poster text-[0.68rem] uppercase tracking-[0.15em]"
                        style={{ color: 'inherit' }}
                      >
                        <Sparkles size={13} />
                        <span>PLATE I · LIQUID WASH STUDY</span>
                      </div>
                    </GlassSurface>
                  </div>

                  {/* Subtle Inlaid Architectural Pen Sketch Vignette */}
                  <div className="absolute bottom-3 right-3 w-28 sm:w-36 aspect-square border border-[var(--ink-rule)] rounded-[10px] shadow-md bg-[var(--bg-card)] p-1 overflow-hidden group">
                    <img
                      src="/images/vintage/sketch_arch.jpg"
                      alt="Hand-drawn architectural ink sketch"
                      className="w-full h-full object-cover filter sepia-[0.25]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-[var(--ink)]/80 text-[var(--bg-surface)] text-[0.55rem] font-mono text-center py-0.5">
                      ARCH. SKETCH N° 4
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
