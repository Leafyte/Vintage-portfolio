'use client';

import { Award, Trophy, Star, ArrowRight, ShieldCheck } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    plate: 'COMMENDATION 01',
    title: 'National Finalist & Top Innovation',
    event: 'Smart India Hackathon (SIH 2024)',
    organization: 'Ministry of Education & Ministry of Consumer Affairs, Govt. of India',
    description:
      'Engineered MANAKSETU: Automated Legal Metrology compliance inspection platform utilizing computer vision OCR and NLP to detect non-compliant packaged commodities across e-commerce marketplaces.',
    badge: 'NATIONAL FINALIST',
    badgeVariant: 'plate-badge-orange',
    accent: 'var(--vintage-orange)',
  },
  {
    plate: 'COMMENDATION 02',
    title: 'Accepted Research Paper at ICIDTSM 2026',
    event: 'International Conference on Intelligent Devices, Technologies, and Systems Management',
    organization: 'Indian Institute of Technology (IIT) Madras',
    description:
      'Published formal treatise investigating hybrid contextual reasoning architectures for low-power edge devices, demonstrating 0.884 context recall with quantized TinyLlama on air-gapped Raspberry Pi silicon.',
    badge: 'PEER-REVIEWED PUBLICATION',
    badgeVariant: 'plate-badge-teal',
    accent: 'var(--vintage-teal)',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            FOLIO IX &nbsp;·&nbsp; COMMENDATIONS &amp; CITATIONS
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">IX.</span>
            <span>Accolades &amp; Distinctions</span>
          </h2>
          <p className="editorial-section-sub">
            Formal recognitions awarded across national innovation competitions and academic research venues.
          </p>
        </div>
      </div>

      {/* Accolades Certificate Plates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {ACHIEVEMENTS.map((item, idx) => (
          <div
            key={idx}
            className="journal-card corner-brackets p-6 sm:p-7 bg-[var(--bg-card)] flex flex-col justify-between"
          >
            <div>
              {/* Card Top Plate Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)]">
                <span className={`plate-badge ${item.badgeVariant}`}>
                  {item.badge}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ink-faint)]">
                  {item.plate}
                </span>
              </div>

              <div className="flex items-start gap-3.5 mb-3">
                <div
                  className="w-10 h-10 border border-[var(--ink)] bg-[var(--bg-card-alt)] flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0_var(--ink)]"
                  style={{ color: item.accent }}
                >
                  <Award size={20} />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--ink)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-poster text-xs uppercase tracking-wider text-[var(--vintage-teal)] font-semibold mt-0.5">
                    {item.event}
                  </p>
                </div>
              </div>

              <p className="text-xs font-mono text-[var(--ink-faint)] mb-3 pb-2 border-b border-[var(--ink-rule)]">
                AWARDED BY: {item.organization}
              </p>

              <p className="text-xs sm:text-sm text-[var(--ink-light)] font-sans leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-4 mt-5 border-t border-dashed border-[var(--ink-rule)] flex items-center justify-between text-[0.65rem] font-mono text-[var(--ink-faint)]">
              <span>VERIFIED CITATION</span>
              <span>CERTIFICATE ARCHIVE</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
