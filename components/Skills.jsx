'use client';

import { Code2, Cpu, Database, Terminal } from 'lucide-react';

const SKILL_DIVISIONS = [
  {
    num: '01',
    name: 'Programming Languages',
    icon: Code2,
    accent: 'var(--vintage-teal)',
    skills: [
      { name: 'Java', level: 5, note: 'Backend services & high-concurrency systems' },
      { name: 'Python', level: 5, note: 'AI/ML, research pipelines & scripting' },
      { name: 'C', level: 4, note: 'Low-level systems & memory management' },
      { name: 'TypeScript', level: 4, note: 'Type-safe full-stack web apps' },
      { name: 'JavaScript (ES6+)', level: 4, note: 'Modern web & Node.js runtimes' },
    ],
  },
  {
    num: '02',
    name: 'AI, Machine Learning & Edge',
    icon: Cpu,
    accent: 'var(--vintage-orange)',
    skills: [
      { name: 'TinyLlama & Ollama', level: 5, note: 'Quantized LLMs on ARM devices' },
      { name: 'Machine Learning', level: 4, note: 'Supervised models & gradient boosting' },
      { name: 'Computer Vision', level: 4, note: 'OCR, layout parsing & document analysis' },
      { name: 'Raspberry Pi / Edge AI', level: 5, note: 'Fully offline hardware deployments' },
      { name: 'TinyML', level: 4, note: 'Memory-capped edge reasoning' },
    ],
  },
  {
    num: '03',
    name: 'Backend & Databases',
    icon: Database,
    accent: 'var(--vintage-indigo)',
    skills: [
      { name: 'Spring Boot', level: 4, note: 'Enterprise microservices & APIs' },
      { name: 'Node.js & Express', level: 4, note: 'Async web servers & REST APIs' },
      { name: 'Flask & FastAPI', level: 4, note: 'ML model serving endpoints' },
      { name: 'SQLite & Vector Search', level: 5, note: 'Embedded offline knowledge stores' },
      { name: 'PostgreSQL & Supabase', level: 4, note: 'Relational schemas & realtime apps' },
    ],
  },
  {
    num: '04',
    name: 'DevOps & Tools',
    icon: Terminal,
    accent: 'var(--vintage-olive)',
    skills: [
      { name: 'Docker & Containers', level: 4, note: 'Reproducible builds & deployment' },
      { name: 'Git & GitHub', level: 5, note: 'Version control, CI & open source' },
      { name: 'Linux / Unix', level: 4, note: 'Shell scripting & server management' },
      { name: 'AWS', level: 3, note: 'EC2, S3 & serverless functions' },
      { name: 'REST APIs', level: 5, note: 'Schema design & performance tuning' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            05 &nbsp;&middot;&nbsp; Technical Stack
          </span>
          <h2 className="editorial-section-title">
            <span>Skills &amp; Tools</span>
          </h2>
          <p className="editorial-section-sub">
            Languages, frameworks, AI tooling, and infrastructure I work with daily.
          </p>
        </div>
      </div>

      {/* 4-Card Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_DIVISIONS.map((division, idx) => {
          const Icon = division.icon;
          return (
            <div
              key={idx}
              className="journal-card corner-brackets p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--ink-rule)]">
                  <div className="flex items-center gap-2.5">
                    <Icon size={17} style={{ color: division.accent }} />
                    <span className="font-sans text-sm font-bold text-[var(--ink)]">
                      {division.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--ink-faint)]">
                    {division.num}
                  </span>
                </div>

                <div className="space-y-4">
                  {division.skills.map((skill, sIdx) => (
                    <div key={sIdx}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif font-bold text-[0.98rem] text-[var(--ink)]">
                          {skill.name}
                        </span>
                        {/* Smooth Pill Proficiency Dots */}
                        <div className="flex items-center gap-1" title={`Proficiency: ${skill.level}/5`}>
                          {[1, 2, 3, 4, 5].map((tick) => (
                            <span
                              key={tick}
                              className={`w-3.5 h-1.5 rounded-full transition-colors ${
                                tick <= skill.level
                                  ? 'bg-[var(--ink)]'
                                  : 'bg-[var(--ink)]/15'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-[var(--ink-light)] font-sans">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
