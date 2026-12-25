'use client';

import { Download, ArrowRight, Sparkles, Mail, MapPin } from 'lucide-react';
import { playSwitchSound } from '@/lib/sound';
import GlassSurface, { GlassGroup } from '@/components/GlassSurface';
import SkeletonImage from '@/components/SkeletonImage';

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
    <section id="hero" className="content-section pt-1 md:pt-4">
      {/* Main Hero Frosted Glass Surface — Keeps text crisp over the vivid Mosaic background */}
      <div className="journal-card p-6 sm:p-8 lg:p-10">
        {/* Clean Top Status Bar */}
        <div className="flex flex-wrap items-center justify-between pb-5 mb-7 border-b border-[var(--ink-rule)] gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="bg-[var(--vintage-teal)] text-white px-3 py-1 rounded-full font-poster tracking-[0.14em] uppercase font-bold text-[0.7rem]">
              Portfolio 2026
            </span>
            <span className="font-sans text-[var(--ink-light)] font-medium">
              Open to Internships &amp; Research
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[var(--ink-faint)] font-mono text-[0.72rem]">
            <MapPin size={13} className="text-[var(--vintage-teal)]" />
            <span>Mysuru, India</span>
          </div>
        </div>

        {/* Hero Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clear Typography & Liquid Glass CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <span className="plate-badge plate-badge-orange">
                AI Researcher &amp; Software Builder
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--ink)] leading-[1.08]">
                Karthik M.
              </h1>

              <p className="font-poster text-base sm:text-lg uppercase tracking-[0.14em] text-[var(--vintage-teal)] font-semibold">
                Computer Science Engineer &nbsp;&middot;&nbsp; Edge AI &nbsp;&middot;&nbsp; Systems
              </p>
            </div>

            <div className="pl-4 border-l-2 border-[var(--vintage-orange)] py-1">
              <p className="font-editorial-body text-xl sm:text-2xl text-[var(--ink)] leading-relaxed italic">
                &ldquo;Building offline AI systems and reliable software engineered for real-world hardware constraints.&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--ink-light)] leading-relaxed font-sans max-w-xl">
              Computer Science student at <strong>Vidyavardhaka College of Engineering, Mysuru</strong>.
              Published author at <strong>ICIDTSM 2026, IIT Madras</strong> for offline contextual AI on Raspberry Pi,
              and National Finalist in the <strong>Smart India Hackathon</strong>.
            </p>

            {/* Liquid Glass Action Bar */}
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
                    className="w-full h-full flex items-center justify-center gap-2 font-sans text-[0.82rem] font-semibold tracking-wide no-underline"
                    style={{ color: 'inherit' }}
                  >
                    <Download size={15} className="text-[var(--vintage-teal)]" />
                    <span>Download Resume</span>
                  </a>
                </GlassSurface>

                <GlassSurface width={168} height={50} borderRadius={25} {...HERO_GLASS}>
                  <a
                    href="#projects"
                    onClick={playSwitchSound}
                    id="hero-view-works"
                    className="w-full h-full flex items-center justify-center gap-2 font-sans text-[0.82rem] font-semibold tracking-wide no-underline"
                    style={{ color: 'inherit' }}
                  >
                    <span>View Projects</span>
                    <ArrowRight size={14} />
                  </a>
                </GlassSurface>

                <GlassSurface width={154} height={50} borderRadius={25} {...HERO_GLASS}>
                  <a
                    href="#contact"
                    onClick={playSwitchSound}
                    id="hero-contact-me"
                    className="w-full h-full flex items-center justify-center gap-2 font-sans text-[0.82rem] font-semibold tracking-wide no-underline"
                    style={{ color: 'inherit' }}
                  >
                    <Mail size={14} className="text-[var(--vintage-orange)]" />
                    <span>Contact Me</span>
                  </a>
                </GlassSurface>
              </GlassGroup>
            </div>
          </div>

          {/* Right Column: Clean Visual Centerpiece with Single Glass Pill */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-3xl border border-[var(--glass-border)] p-2.5 bg-[var(--bg-card-alt)]/75 shadow-lg">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--glass-border)] watercolor-wash-overlay">
                  <SkeletonImage
                    src="/images/vintage/watercolor_abstract.webp"
                    alt="Expressive watercolor artwork"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover filter contrast-[1.05] saturate-[1.1]"
                    loading="eager"
                  />

                  {/* Single Clean Liquid Glass Caption Pill */}
                  <div className="absolute top-4 left-4 right-4 z-10 flex justify-start pointer-events-auto">
                    <GlassSurface
                      width={236}
                      height={42}
                      borderRadius={21}
                      {...HERO_GLASS}
                      style={{ maxWidth: '100%' }}
                    >
                      <div
                        className="flex items-center gap-2 px-3.5 font-sans text-xs font-semibold tracking-wide"
                        style={{ color: 'inherit' }}
                      >
                        <Sparkles size={13} />
                        <span>Watercolor &amp; Ink Study</span>
                      </div>
                    </GlassSurface>
                  </div>

                  {/* Subtle Inlaid Architectural Sketch */}
                  <div className="absolute bottom-3 right-3 z-10 w-24 sm:w-28 aspect-square border border-[var(--glass-border)] rounded-2xl shadow-lg bg-[var(--bg-card)]/90 p-1 overflow-hidden">
                    <SkeletonImage
                      src="/images/vintage/sketch_arch.webp"
                      alt="Hand-drawn architectural ink sketch"
                      wrapperClassName="w-full h-full rounded-xl"
                      className="w-full h-full object-cover filter sepia-[0.2]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
