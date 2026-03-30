import { useEffect, useState } from 'react';
import { PixelInvader } from '@/components/PixelInvader';

const SYSTEM_LOGS = [
  { type: 'SUCCESS', msg: 'Compiled design system tokens' },
  { type: 'SUCCESS', msg: 'Refactored user journey map' },
  { type: 'UPDATE', msg: 'Pushed new case study: Fintech App' },
  { type: 'UPDATE', msg: 'Optimized web performance' },
  { type: 'SUCCESS', msg: 'Launched skr.design v2.0' },
  { type: 'UPDATE', msg: 'New client: Andrew White onboarded' },
];

function SystemLog() {
  const [lines, setLines] = useState<typeof SYSTEM_LOGS>([]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < SYSTEM_LOGS.length) {
        setLines(prev => [...prev, SYSTEM_LOGS[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 380);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0d0d0d] border border-border/50 rounded-sm p-4 h-full min-h-[180px]">
      <div className="text-[10px] text-muted-foreground/60 mb-3 tracking-widest">SYSTEM LOG_</div>
      <div className="space-y-2 font-mono text-[11px]">
        {lines.map((line, i) => (
          <div key={i} className="flex items-start gap-2 leading-relaxed">
            <span className={`shrink-0 font-bold ${line.type === 'SUCCESS' ? 'text-green-500' : 'text-[#e8643a]'}`}>
              [{line.type}]
            </span>
            <span className="text-foreground/70">{line.msg}</span>
          </div>
        ))}
        {lines.length < SYSTEM_LOGS.length && (
          <div className="flex items-center gap-1 text-muted-foreground/40">
            <span className="cursor-blink">_</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="main" className="mt-6" data-testid="section-main">
      {/* Terminal window with orange border */}
      <div className="terminal-window rounded-sm">
        {/* Window title tab */}
        <div className="flex items-center -mt-px -mx-px">
          <div className="flex items-center gap-2 border border-[#e8643a] bg-[#111] px-3 py-1 rounded-t-sm -mb-px relative z-10">
            <span className="text-[11px] font-bold text-foreground tracking-wider uppercase">EVGENY_SHKURATOV</span>
            <span className="text-[10px] border border-[#e8643a]/50 text-[#e8643a]/80 px-1.5 py-0.5 rounded-sm">v5.0.1</span>
          </div>
        </div>

        {/* Window body */}
        <div className="p-6 md:p-8 bg-[#101010]">
          <div className="flex flex-col md:flex-row gap-8 md:gap-10">
            {/* Left: hero content */}
            <div className={`flex-1 fade-up ${visible ? 'visible' : ''}`}>
              <div className="mb-5">
                <PixelInvader size={6} />
              </div>

              <h1
                className="text-[2.6rem] md:text-[3.2rem] font-bold leading-[1.1] text-white mb-5"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800 }}
              >
                Hello, stranger!<br />Ready to explore?
              </h1>

              <p className="text-[13px] text-muted-foreground/70 mb-5">
                Design Thinking <span className="text-[#e8643a]/60">•</span> Shkuratov Pro
              </p>

              <div className="flex items-center gap-2 border border-border/50 bg-[#0d0d0d] rounded-sm px-3 py-1.5 w-fit text-[12px] text-muted-foreground/70">
                <span className="text-[#e8643a]/70">📍</span>
                <span>/Users/needs/solutions</span>
              </div>
            </div>

            {/* Right: system log */}
            <div className={`w-full md:w-72 fade-up ${visible ? 'visible' : ''}`} style={{ transitionDelay: '200ms' }}>
              <SystemLog />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
