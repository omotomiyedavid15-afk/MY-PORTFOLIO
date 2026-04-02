import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'wouter';
import { CommandPalette } from '@/components/CommandPalette';

const SKILLS = {
  'design/': [
    'design_systems.fig',
    'product_strategy.fig',
    'ui_systems.fig',
    'user_research.pdf',
    'prototyping.fig',
  ],
  'thinking/': [
    'design_thinking.md',
    'systems_design.ts',
    'first_principles.md',
    'founder_mindset.sh',
    'problem_framing.md',
  ],
  'tools/': [
    'figma.app',
    'framer.app',
    'notion.app',
    'linear.app',
    'cursor.app',
    'antigravity',
    'pencil.dev',
    'paper.design',
  ],
};

const WORK_HISTORY = [
  {
    period: '2023 — 2025',
    role: 'Product Designer',
    company: 'GradrAI',
    desc: 'Crafted intuitive, engaging interfaces for an edtech platform helping students showcase their skills to employers. Designed end-to-end user flows, visual systems, and interactive prototypes aligned with the product\'s mission and brand.',
    tags: ['EdTech', 'UI Design', 'Prototyping', 'User Research'],
    color: 'text-sky-400',
  },
  {
    period: 'JUL 2024 — MAY 2025',
    role: 'Lead Product Designer',
    company: 'Mathema Nigeria',
    desc: 'Led end-to-end UX/UI design for an AI-powered math learning mobile app. Spearheaded a full product overhaul focused on improving learning outcomes through personalization, accessibility, and user engagement.',
    tags: ['EdTech', 'AI Product', 'Mobile Design', 'Accessibility'],
    color: 'text-sky-400',
  },
  {
    period: 'FEB 2025 — JUL 2025',
    role: 'Product Team Lead',
    company: 'Synoloop Solutions',
    desc: 'Led the full design lifecycle for a software agency serving diverse global clients. Managed cross-functional teams from discovery through delivery, ensuring user-centric solutions shipped on time across multiple concurrent digital products.',
    tags: ['Team Leadership', 'Design Ops', 'Client Management', 'Agile'],
    color: 'text-sky-400',
  },
  {
    period: '2025 — PRESENT',
    role: 'Freelance Product Designer',
    company: 'Independent',
    desc: 'Partnering with startups and agencies to design intuitive, high-impact products across Health, Education, Security, Finance, and Payments. Transforming complex domain problems into clean, functional interfaces that drive engagement and business growth.',
    tags: ['Fintech', 'Healthtech', 'Design Systems', 'UX Strategy'],
    color: 'text-[#e8643a]',
  },
];

export default function About() {
  const [, navigate] = useLocation();
  const [visible, setVisible] = useState(false);
  const [typedCmd, setTypedCmd] = useState('');
  const [dotY, setDotY] = useState<number | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>('https://drive.google.com/thumbnail?id=19gsfOiyigyQVl_StPO-CGSVGUy6iE5Io&sz=w800');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const FULL_CMD = 'curriculum_vitae --detailed';

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPhotoUrl(URL.createObjectURL(file));
  };

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Typewriter for the terminal command
  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setTypedCmd(FULL_CMD.slice(0, i));
        if (i >= FULL_CMD.length) clearInterval(interval);
      }, 45);
      return () => clearInterval(interval);
    }, 1200);
    return () => clearTimeout(delay);
  }, [visible]);

  const handleTimelineMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = timelineRef.current?.getBoundingClientRect();
    if (!rect) return;
    setDotY(e.clientY - rect.top);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      <div className="max-w-3xl mx-auto px-6 py-8">

        {/* Top bar */}
        <div className={`fade-up ${visible ? 'visible' : ''} flex items-center justify-between mb-10`}>
          <button
            onClick={() => navigate('/')}
            className="text-[13px] text-muted-foreground/60 hover:text-[#e8643a] transition-colors flex items-center gap-1"
          >
            <span>&lt;</span> Back to home
          </button>
          <span className="text-[11px] text-muted-foreground/40">v5.0.1 / about.md</span>
        </div>

        {/* ── BIO / BACKGROUND ─────────────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-10`} style={{ transitionDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 border-t border-[#e8643a]" />
            <span className="text-[11px] font-bold text-[#e8643a] tracking-widest">BIO / BACKGROUND</span>
            <div className="flex-1 border-t border-[#e8643a]/20" />
          </div>

          <div className="terminal-window rounded-sm bg-[#101010] p-6 md:p-8">
            {/* Headline */}
            <h1
              className="text-[2rem] md:text-[2.4rem] font-bold leading-[1.15] mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800 }}
            >
              Bridging the gap between{' '}
              <span className="text-[#e8643a]">complex systems</span>
              {' '}and{' '}
              <span className="text-sky-400">human emotion.</span>
            </h1>

            {/* Photo upload + two-column body */}
            <div className="flex flex-col md:flex-row gap-6">
              {/* Left: photo upload + bio text */}
              <div className="flex-1 space-y-4">

                {/* Image upload area */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="relative w-28 h-28 border border-dashed border-border/50 rounded-full bg-[#0d0d0d] hover:border-[#e8643a]/60 hover:bg-[#e8643a]/[0.03] transition-all group overflow-hidden"
                >
                  {photoUrl ? (
                    <>
                      <img src={photoUrl} alt="Profile" className="w-full h-full object-cover" style={{ objectPosition: '50% 20%' }} />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-[11px] text-foreground/80">Click to replace</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full gap-1">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground/40 group-hover:text-[#e8643a]/60 transition-colors">
                        <rect x="3" y="3" width="18" height="18" rx="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <path d="m21 15-5-5L5 21"/>
                      </svg>
                      <span className="text-[9px] text-muted-foreground/40 group-hover:text-[#e8643a]/60 transition-colors text-center leading-tight px-1">
                        upload
                      </span>
                    </div>
                  )}
                </button>

                <div className="space-y-3 text-[13px] text-foreground/65 leading-relaxed">
                <p>I'm a design engineer who bridges design and code to build intelligent tools that solve real problems. Starting in graphic design, I evolved through UI/UX into systems thinking—now I specialize in creating scalable design systems and shipping production-ready experiences.</p>
                  <p>I leverage AI to augment my design process—building custom tools, automating workflows, and developing software that solves problems faster. Whether it's crafting design systems from scratch, prototyping with AI assistance, or engineering interfaces that just work, I believe in user-centered solutions that are both intuitive and impactful.

                  Design isn't just aesthetics. It's problem-solving through code, systems, and thoughtful execution.</p>
                </div>
              </div>

              {/* Right: status card */}
              <div className="w-full md:w-60 shrink-0 border border-border/50 rounded-sm bg-[#0d0d0d] overflow-hidden self-start">
                <div className="border-b border-border/40 px-4 py-3 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full border border-[#e8643a]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#e8643a] text-[11px]">⬡</span>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground/50 tracking-widest mb-0.5">CURRENT STATUS</div>
                    <div className="text-[11px] text-[#e8643a]">Available for Q4 projects</div>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full border border-border/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-muted-foreground/50 text-[11px]">📍</span>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground/50 tracking-widest mb-0.5">LOCATION</div>
                    <div className="text-[11px] text-foreground/70">Remote / UTC+3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CORE COMPETENCIES ────────────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-10`} style={{ transitionDelay: '250ms' }}>
          <div className="text-[11px] font-bold text-[#e8643a] tracking-widest mb-4">CORE_COMPETENCIES.SH</div>

          {/* macOS terminal window */}
          <div className="border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center gap-0 border-b border-border/40 px-4 py-2 bg-[#111]">
              <div className="flex items-center gap-1.5 mr-auto">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-muted-foreground/40 mx-auto">terminal — tree stack/</span>
              <div className="ml-auto w-12" />
            </div>

            {/* Terminal body */}
            <div className="p-5">
              {/* Prompt */}
              <div className="text-[12px] mb-5">
                <span className="text-green-400">visitor@portfolio</span>
                <span className="text-muted-foreground/50"> ~ $ </span>
                <span className="text-foreground/80">tree skills/</span>
              </div>

              {/* Three-column tree */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {Object.entries(SKILLS).map(([dir, files]) => (
                  <div key={dir}>
                    <div className="text-[12px] text-[#e8643a] mb-2">
                      <span className="text-muted-foreground/40 mr-1">□</span>
                      {dir}
                    </div>
                    <div className="space-y-1">
                      {files.map((file, i) => (
                        <div key={file} className="text-[11px] text-foreground/60 flex items-center gap-1">
                          <span className="text-muted-foreground/30 shrink-0">{i === files.length - 1 ? '└──' : '├──'}</span>
                          <span>{file}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Command line */}
              <div className="mt-6 text-[12px] flex items-center gap-1">
                <span className="text-[#e8643a]">&gt;</span>
                <span className="text-foreground/70 ml-1">{typedCmd}</span>
                {typedCmd.length < FULL_CMD.length && (
                  <span className="cursor-blink text-[#e8643a]">_</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── WORK HISTORY / LOGS ──────────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-12`} style={{ transitionDelay: '400ms' }}>
          <div className="text-[11px] font-bold text-[#e8643a] tracking-widest mb-8">WORK_HISTORY / LOGS</div>

          {/* Alternating timeline */}
          <div
            ref={timelineRef}
            className="relative"
            onMouseMove={handleTimelineMouseMove}
            onMouseLeave={() => setDotY(null)}
          >
            {/* Center line */}
            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-border/40 -translate-x-1/2" />
            {/* Mouse-following dot */}
            {dotY !== null && (
              <div
                className="hidden sm:block absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#e8643a] border-2 border-[#e8643a] z-20 pointer-events-none transition-none"
                style={{ top: dotY - 6 }}
              />
            )}

            <div className="space-y-0">
              {WORK_HISTORY.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={i}
                    className={`relative flex items-start gap-0 mb-10 fade-up ${visible ? 'visible' : ''}`}
                    style={{ transitionDelay: `${500 + i * 120}ms` }}
                  >
                    {/* Left content (even) */}
                    <div className={`flex-1 ${isLeft ? 'sm:pr-10 text-left sm:text-right' : 'sm:pr-10 hidden sm:block'}`}>
                      {isLeft && (
                        <div>
                          <div className="text-[11px] text-[#e8643a] mb-1">{item.period}</div>
                          <div className="text-[17px] font-bold text-foreground mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.role}</div>
                          <div className={`text-[12px] mb-2 font-mono ${item.color}`}>{item.company}</div>
                          <p className="text-[11px] text-muted-foreground/60 leading-relaxed">{item.desc}</p>
                        </div>
                      )}
                    </div>

                    {/* Center dot (static marker) */}
                    <div className="hidden sm:flex flex-col items-center shrink-0 z-10">
                      <div className="w-2 h-2 rounded-full border border-border/40 bg-background mt-1.5" />
                    </div>

                    {/* Right content (odd) */}
                    <div className={`flex-1 ${!isLeft ? 'sm:pl-10' : 'sm:pl-10 hidden sm:block'}`}>
                      {!isLeft && (
                        <div>
                          <div className="text-[11px] text-[#e8643a] mb-1">{item.period}</div>
                          <div className="text-[17px] font-bold text-foreground mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.role}</div>
                          <div className={`text-[12px] mb-2 font-mono ${item.color}`}>{item.company}</div>
                          <p className="text-[11px] text-muted-foreground/60 leading-relaxed">{item.desc}</p>
                        </div>
                      )}
                      {/* Tags always visible on right side */}
                      <div className={`flex flex-wrap gap-1.5 mt-3 ${!isLeft ? '' : 'justify-end'}`}>
                        {item.tags.map(tag => (
                          <span key={tag} className="text-[10px] border border-border/40 px-2 py-0.5 rounded-sm text-muted-foreground/50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mobile: show all content stacked */}
                    <div className="sm:hidden flex-1">
                      <div className="text-[11px] text-[#e8643a] mb-1">{item.period}</div>
                      <div className="text-[16px] font-bold text-foreground mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.role}</div>
                      <div className={`text-[12px] mb-2 font-mono ${item.color}`}>{item.company}</div>
                      <p className="text-[11px] text-muted-foreground/60 leading-relaxed mb-2">{item.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map(tag => (
                          <span key={tag} className="text-[10px] border border-border/40 px-2 py-0.5 rounded-sm text-muted-foreground/50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Command palette — type to navigate */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-10`} style={{ transitionDelay: '900ms' }}>
          <CommandPalette />
        </div>

      </div>
    </div>
  );
}
