import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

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
    'arc_browser.app',
  ],
};

const WORK_HISTORY = [
  {
    period: '2021 — PRESENT',
    role: 'Lead Product Designer',
    company: 'Shkuratov Studio',
    desc: 'Building design systems and helping founders ship better products. Created skr.design and Shkuratov Pro as scalable design education platforms.',
    tags: ['Strategy', 'DS Ops', 'Education'],
    color: 'text-[#e8643a]',
  },
  {
    period: '2019 — 2021',
    role: 'Senior Product Designer',
    company: 'Enterprise SaaS',
    desc: 'Led product design for a B2B communication platform. Scaled the design system to support large engineering teams.',
    tags: ['AI Integration', 'B2B', 'SaaS'],
    color: 'text-sky-400',
  },
  {
    period: '2017 — 2019',
    role: 'Product Designer',
    company: 'Creative Agency',
    desc: 'Designed and shipped over 12 digital products for early-stage startups. Specialized in rapid prototyping and high-fidelity visuals.',
    tags: ['Agency', 'Startups', 'Webflow'],
    color: 'text-sky-400',
  },
  {
    period: '2014 — 2017',
    role: 'UI/UX Designer',
    company: 'Freelance',
    desc: 'Foundation in visual design, human-computer interaction, and building products users actually enjoy using.',
    tags: ['Freelance', 'Visual Design'],
    color: 'text-sky-400',
  },
];

export default function About() {
  const [, navigate] = useLocation();
  const [visible, setVisible] = useState(false);
  const [typedCmd, setTypedCmd] = useState('');
  const FULL_CMD = 'curriculum_vitae --detailed';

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

            {/* Two-column body */}
            <div className="flex flex-col md:flex-row gap-6">
              {/* Left: bio text */}
              <div className="flex-1 space-y-3 text-[13px] text-foreground/65 leading-relaxed">
                <p>A product designer turned systems thinker. I started in graphic design, grew into UI/UX, and now specialize in building scalable design systems and intuitive digital experiences. I’ve worked on multiple projects across different companies, leading design for products, creating design systems from scratch, and shipping user-centered features that improved usability.</p>
                <p>
                  My approach is rooted in the belief that utility shouldn't come at the cost of delight. Whether it's a real-time messaging platform or a complex data dashboard, I focus on the human on the other side of the screen.
                </p>
              </div>

              {/* Right: status card */}
              <div className="w-full md:w-60 shrink-0 border border-border/50 rounded-sm bg-[#0d0d0d] overflow-hidden">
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
          <div className="relative">
            {/* Center line */}
            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-border/40 -translate-x-1/2" />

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

                    {/* Center dot */}
                    <div className="hidden sm:flex flex-col items-center shrink-0 z-10">
                      <div className={`w-3 h-3 rounded-full border-2 mt-1 ${i === 0 ? 'bg-[#e8643a] border-[#e8643a]' : 'bg-background border-border/60'}`} />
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

        {/* Bottom terminal nav bar */}
        <div className={`fade-up ${visible ? 'visible' : ''} border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden`} style={{ transitionDelay: '900ms' }}>
          <div className="flex items-center border-b border-border/40 px-4 py-2 bg-[#111]">
            <div className="flex items-center gap-1.5 mr-auto">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="text-[11px] text-muted-foreground/40 mx-auto">terminal — navigation</span>
            <div className="ml-auto w-12" />
          </div>
          <div className="px-5 py-4 flex flex-wrap gap-4 text-[12px]">
            <button onClick={() => navigate('/')} className="text-muted-foreground/50 hover:text-[#e8643a] transition-colors">cd ~/</button>
            <button onClick={() => navigate('/works')} className="text-muted-foreground/50 hover:text-[#e8643a] transition-colors">cd ~/works</button>
            <button onClick={() => navigate('/contact')} className="text-muted-foreground/50 hover:text-[#e8643a] transition-colors">cd ~/contact</button>
            <button onClick={() => navigate('/products')} className="text-muted-foreground/50 hover:text-[#e8643a] transition-colors">cd ~/products</button>
          </div>
        </div>

      </div>
    </div>
  );
}
