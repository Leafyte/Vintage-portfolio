'use client';

import { Newspaper, ArrowRight, Clock, Calendar, ExternalLink } from 'lucide-react';

const POSTS = [
  {
    plate: 'DISPATCH 01',
    title: 'My Resume and Portfolio Story: How I Stopped Having Two Documents That Said Different Things',
    description:
      'How aligning my resume, GitHub, and portfolio into a unified narrative turned a scattered project list into a compelling engineering story.',
    readTime: '5 min read',
    date: 'OCTOBER 2026',
    url: 'https://leafyte.medium.com/my-resume-and-portfolio-story-how-i-stopped-having-two-documents-that-said-different-things-6da5bee7f034',
    badge: 'ENGINEERING NARRATIVE',
  },
  {
    plate: 'DISPATCH 02',
    title: 'Stop Typing Vague Prompts: How Students Can Get Better at Vibe Coding',
    description:
      'Moving past slot-machine prompting — practical lessons on crafting detailed design prompts, idea validation, and building real products with AI.',
    readTime: '6 min read',
    date: 'OCTOBER 2026',
    url: 'https://leafyte.medium.com/stop-typing-vague-prompts-how-students-can-get-better-at-vibe-coding-62785a9040dc',
    badge: 'APPLIED AI PRACTICE',
  },
  {
    plate: 'DISPATCH 03',
    title: 'How We Went From “I Think RL Is Cool” to a Research Paper (And How You Can Too)',
    description:
      'The honest, step-by-step journey of how undergrads with zero prior research background built an RL NPC framework and published an IEEE paper.',
    readTime: '5 min read',
    date: 'OCTOBER 2026',
    url: 'https://leafyte.medium.com/how-we-went-from-i-think-rl-is-cool-to-a-research-paper-and-how-you-can-too-dba9a7823422',
    badge: 'RESEARCH BLUEPRINT',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            FOLIO VIII &nbsp;·&nbsp; ESSAYS, COMMENTARY &amp; DISPATCHES
          </span>
          <h2 className="editorial-section-title">
            <span className="editorial-section-number">VIII.</span>
            <span>Dispatches &amp; Essays</span>
          </h2>
          <p className="editorial-section-sub">
            Published essays exploring software philosophy, generative craftsmanship, and undergraduate research methodologies.
          </p>
        </div>

        <a
          href="https://medium.com/@leafyte"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-header-link"
        >
          <span>Examine All on Medium</span>
          <ArrowRight size={14} />
        </a>
      </div>

      {/* Editorial Broadsheet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {POSTS.map((post, idx) => (
          <a
            key={idx}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="journal-card corner-brackets p-6 bg-[var(--bg-card)] flex flex-col justify-between group no-underline text-[var(--ink)]"
          >
            <div>
              {/* Header Meta */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)] text-xs">
                <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[var(--vintage-teal)] font-bold">
                  {post.plate}
                </span>
                <span className="flex items-center gap-1 font-mono text-[0.65rem] text-[var(--ink-faint)]">
                  <Clock size={11} /> {post.readTime}
                </span>
              </div>

              <div className="mb-2">
                <span className="plate-badge plate-badge-orange text-[0.65rem] mb-2 inline-block">
                  {post.badge}
                </span>
                <h3 className="font-serif text-lg font-bold group-hover:text-[var(--vintage-teal)] transition-colors leading-snug">
                  {post.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[var(--ink-light)] leading-relaxed font-sans line-clamp-3">
                {post.description}
              </p>
            </div>

            {/* Card Footer Link */}
            <div className="pt-4 mt-4 border-t border-[var(--ink-rule)] flex items-center justify-between text-xs font-poster tracking-wider uppercase text-[var(--vintage-teal)] font-semibold">
              <span className="font-mono text-[0.68rem] text-[var(--ink-faint)]">
                {post.date}
              </span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Read Dispatch</span>
                <ArrowRight size={12} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
