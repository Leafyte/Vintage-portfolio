'use client';

import { Award } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    num: 'Award 01',
    title: 'National Finalist — Smart India Hackathon',
    event: 'Smart India Hackathon (SIH 2024)',
    organization: 'Ministry of Education & Ministry of Consumer Affairs, Govt. of India',
    description:
      'Built MANAKSETU, an automated Legal Metrology compliance checker using OCR and NLP to detect non-compliant product packaging across e-commerce listings.',
    badge: 'National Finalist',
    badgeVariant: 'plate-badge-orange',
    accent: 'var(--vintage-orange)',
  },
  {
    num: 'Award 02',
    title: 'Accepted Research Paper — ICIDTSM 2026',
    event: 'International Conference on Intelligent Devices, Technologies & Systems Management',
    organization: 'Indian Institute of Technology (IIT) Madras',
    description:
      'Published peer-reviewed research on hybrid contextual reasoning for offline Edge AI, reaching 0.884 context recall on a Raspberry Pi 4B.',
    badge: 'Published Research',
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
            09 &nbsp;&middot;&nbsp; Recognition
          </span>
          <h2 className="editorial-section-title">
            <span>Achievements &amp; Awards</span>
          </h2>
          <p className="editorial-section-sub">
            National hackathon recognition and peer-reviewed academic milestones.
          </p>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {ACHIEVEMENTS.map((item, idx) => (
          <div
            key={idx}
            className="journal-card corner-brackets p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--ink-rule)]">
                <span className={`plate-badge ${item.badgeVariant}`}>
                  {item.badge}
                </span>
                <span className="font-mono text-xs text-[var(--ink-faint)]">
                  {item.num}
                </span>
              </div>

              <div className="flex items-start gap-3.5 mb-3">
                <div
                  className="w-11 h-11 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-card-alt)]/80 flex items-center justify-center flex-shrink-0 shadow-sm"
                  style={{ color: item.accent }}
                >
                  <Award size={20} />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--ink)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--vintage-teal)] mt-0.5">
                    {item.event}
                  </p>
                </div>
              </div>

              <p className="text-xs font-mono text-[var(--ink-faint)] mb-3 pb-2.5 border-b border-[var(--ink-rule)]">
                By: {item.organization}
              </p>

              <p className="text-sm text-[var(--ink-light)] font-sans leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
