'use client';

import { ArrowRight, Clock } from 'lucide-react';

const POSTS = [
  {
    num: 'Article 01',
    title: 'My Resume and Portfolio Story: How I Stopped Having Two Documents That Said Different Things',
    description:
      'How aligning my resume, GitHub, and portfolio into one consistent story turned a scattered project list into a clear engineering profile.',
    readTime: '5 min read',
    date: 'October 2026',
    url: 'https://leafyte.medium.com/my-resume-and-portfolio-story-how-i-stopped-having-two-documents-that-said-different-things-6da5bee7f034',
    badge: 'Career & Writing',
  },
  {
    num: 'Article 02',
    title: 'Stop Typing Vague Prompts: How Students Can Get Better at Vibe Coding',
    description:
      'Practical lessons on writing clear design prompts, validating ideas early, and shipping real software with AI tools.',
    readTime: '6 min read',
    date: 'October 2026',
    url: 'https://leafyte.medium.com/stop-typing-vague-prompts-how-students-can-get-better-at-vibe-coding-62785a9040dc',
    badge: 'Applied AI',
  },
  {
    num: 'Article 03',
    title: 'How We Went From “I Think RL Is Cool” to a Research Paper (And How You Can Too)',
    description:
      'Step-by-step story of how undergrads with no prior research experience built an RL NPC framework and published an IEEE paper.',
    readTime: '5 min read',
    date: 'October 2026',
    url: 'https://leafyte.medium.com/how-we-went-from-i-think-rl-is-cool-to-a-research-paper-and-how-you-can-too-dba9a7823422',
    badge: 'Research Guide',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="content-section">
      {/* Section Header */}
      <div className="editorial-section-header">
        <div>
          <span className="editorial-section-tag">
            08 &nbsp;&middot;&nbsp; Writing
          </span>
          <h2 className="editorial-section-title">
            <span>Blog &amp; Articles</span>
          </h2>
          <p className="editorial-section-sub">
            Essays on software engineering, practical AI workflows, and undergraduate research.
          </p>
        </div>

        <a
          href="https://medium.com/@leafyte"
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-header-link"
        >
          <span>Read All on Medium</span>
          <ArrowRight size={14} />
        </a>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {POSTS.map((post, idx) => (
          <a
            key={idx}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="journal-card corner-brackets p-6 flex flex-col justify-between group no-underline text-[var(--ink)]"
          >
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--ink-rule)] text-xs">
                <span className="font-mono text-xs text-[var(--vintage-teal)] font-bold">
                  {post.num}
                </span>
                <span className="flex items-center gap-1 font-mono text-xs text-[var(--ink-faint)]">
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>

              <div className="mb-2.5">
                <span className="plate-badge plate-badge-orange text-[0.65rem] mb-2.5 inline-block">
                  {post.badge}
                </span>
                <h3 className="font-serif text-lg font-bold group-hover:text-[var(--vintage-teal)] transition-colors leading-snug">
                  {post.title}
                </h3>
              </div>

              <p className="text-sm text-[var(--ink-light)] leading-relaxed font-sans line-clamp-3">
                {post.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[var(--ink-rule)] flex items-center justify-between text-xs font-sans font-semibold text-[var(--vintage-teal)]">
              <span className="font-mono text-xs text-[var(--ink-faint)] font-normal">
                {post.date}
              </span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Read Article</span>
                <ArrowRight size={13} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
