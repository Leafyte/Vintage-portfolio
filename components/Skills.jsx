'use client';

import { Wrench, Sparkles, Code2, Cpu, Database, Terminal } from 'lucide-react';

const SKILL_DIVISIONS = [
  {
    num: 'PLATE I',
    name: 'Foundational Dialects & Logic',
    icon: Code2,
    accent: 'var(--vintage-teal)',
    skills: [
      { name: 'Java', level: 5, note: 'Primary Backend & High-Concurrency Systems' },
      { name: 'Python', level: 5, note: 'AI/ML, Research Pipelines & Scripting' },
      { name: 'C', level: 4, note: 'Hardware Interfaces & Memory Primitives' },
      { name: 'TypeScript', level: 4, note: 'Type-Safe Web & Full-Stack Tooling' },
      { name: 'JavaScript (ES6+)', level: 4, note: 'Interactive Web & Node Runtimes' },
    ],
  },
  {
    num: 'PLATE II',
    name: 'Constrained Intelligence & Neural Kernels',
    icon: Cpu,
    accent: 'var(--vintage-orange)',
    skills: [
      { name: 'TinyLlama & Ollama', level: 5, note: 'Quantized LLM Execution on ARM Silicon' },
      { name: 'Machine Learning', level: 4, note: 'Supervised Learning, Regressors, Ensembles' },
      { name: 'Computer Vision', level: 4, note: 'OCR, Bounding Box Parsing, Feature Maps' },
      { name: 'Raspberry Pi / Edge AI', level: 5, note: 'Fully Offline Hardware Deployments' },
      { name: 'TinyML Primitives', level: 4, note: 'Memory-Capped Edge Reasoning Architectures' },
    ],
  },
  {
    num: 'PLATE III',
    name: 'Architectural Foundries & Data Stores',
    icon: Database,
    accent: 'var(--vintage-indigo)',
    skills: [
      { name: 'Spring Boot', level: 4, note: 'Enterprise Microservices & Dependency Injection' },
      { name: 'Node.js & Express', level: 4, note: 'Asynchronous Services & RESTful Gateways' },
      { name: 'Flask & FastAPI', level: 4, note: 'High-Throughput ML Serving Endpoints' },
      { name: 'SQLite & Vector Buffers', level: 5, note: 'Embedded Air-Gapped Knowledge Stores' },
      { name: 'PostgreSQL & Supabase', level: 4, note: 'Relational Schemas & Realtime Data' },
    ],
  },
  {
    num: 'PLATE IV',
    name: 'Field Crucible & Orchestration',
    icon: Terminal,
    accent: 'var(--vintage-olive)',
    skills: [
      { name: 'Docker & Containers', level: 4, note: 'Reproducible Build Environments' },
      { name: 'Git & GitHub Workflows', level: 5, note: 'Branching, Automation & Open Source' },
      { name: 'Linux / Unix Core', level: 4, note: 'POSIX Shell Scripting & Daemon Management' },
      { name: 'AWS Cloud Primitives', level: 3, note: 'EC2, S3, Edge Lambda Functions' },
      { name: 'REST & API Protocols', level: 5, note: 'Schema Validation & Payload Optimization' },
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
            FOLIO V &nbsp;·&nbsp; THE ARCHIVAL COMPENDIUM
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">V.</span>
            <span>Technical Disciplines &amp; Crafts</span>
          </h2>
          <p className="editorial-section-sub">
            An organized survey of computational tools, engineering dialects, and applied practices.
          </p>
        </div>
      </div>

      {/* Skills 4-Division Editorial Plate Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_DIVISIONS.map((division, idx) => {
          const Icon = division.icon;
          return (
            <div
              key={idx}
              className="journal-card corner-brackets p-5 sm:p-6 bg-[var(--bg-card)] flex flex-col justify-between"
            >
              <div>
                {/* Plate Sub-Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)]">
                  <div className="flex items-center gap-2">
                    <Icon size={16} style={{ color: division.accent }} />
                    <span className="font-poster text-xs uppercase tracking-[0.15em] font-bold text-[var(--ink)]">
                      {division.name}
                    </span>
                  </div>
                  <span className="font-mono text-[0.65rem] text-[var(--ink-faint)] tracking-widest">
                    {division.num}
                  </span>
                </div>

                {/* Skills Specimen Rows */}
                <div className="space-y-3.5">
                  {division.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="group">
                      <div className="flex items-baseline justify-between mb-1">
                        <span className="font-serif font-bold text-[0.95rem] text-[var(--ink)]">
                          {skill.name}
                        </span>
                        {/* Custom Letterpress Gauge (Replaces circular progress bars) */}
                        <div className="flex items-center gap-1" title={`Proficiency rating: ${skill.level}/5`}>
                          {[1, 2, 3, 4, 5].map((tick) => (
                            <span
                              key={tick}
                              className={`w-3 h-1.5 border border-[var(--ink)] transition-colors ${
                                tick <= skill.level
                                  ? 'bg-[var(--ink)]'
                                  : 'bg-transparent opacity-20'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[var(--ink-light)] font-sans">
                        <span className="italic font-editorial-body text-[0.88rem] text-[var(--ink-light)]">
                          {skill.note}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom ledger rule */}
              <div className="pt-4 mt-4 border-t border-dashed border-[var(--ink-rule)] flex items-center justify-between text-[0.65rem] font-mono text-[var(--ink-faint)]">
                <span>VERIFIED REPERTOIRE</span>
                <span>STATUS: OPERATIONAL</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quote Banner: Antique Woodblock Print Style */}
      <div className="mt-8 border-2 border-[var(--ink)] bg-[var(--bg-surface)] p-6 text-center relative shadow-[3px_3px_0_var(--ink)]">
        <div className="max-w-2xl mx-auto space-y-2">
          <p className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)] italic leading-snug">
            &ldquo;Consistent effort compounds into extraordinary results.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-3 text-xs font-poster tracking-[0.18em] uppercase text-[var(--vintage-orange)] font-semibold">
            <span>&mdash; Karthik M.</span>
            <span>&bull;</span>
            <span className="text-[var(--ink-faint)]">Mysuru, MMXXVI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
