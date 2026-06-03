import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'wouter';

const BOOT_LINES = [
  { text: 'Initializing case_studies.sh...', delay: 0, color: 'text-foreground/60' },
  { text: 'Scanning project archives... found 0 entries', delay: 320, color: 'text-foreground/60' },
  { text: 'Loading research documents... [PENDING]', delay: 640, color: 'text-yellow-400/80' },
  { text: 'Compiling narrative threads... [PENDING]', delay: 960, color: 'text-yellow-400/80' },
  { text: 'Rendering visual assets... [PENDING]', delay: 1280, color: 'text-yellow-400/80' },
  { text: '[WARN] Content module not yet deployed', delay: 1700, color: 'text-yellow-400' },
  { text: '[INFO] Estimated availability: Soon™', delay: 2050, color: 'text-foreground/50' },
  { text: 'Fallback mode: displaying hold screen', delay: 2400, color: 'text-foreground/50' },
];

const PROGRESS_STEPS = [
  { label: 'Research', pct: 78 },
  { label: 'Writing', pct: 45 },
  { label: 'Design', pct: 30 },
  { label: 'Publishing', pct: 0 },
];

const TEASER_STUDIES = [
  { id: '01', codename: 'THE BIRTH OF FLOWFORGE: WHY I BUILT AN AI TOOL TO SIMPLIFY HANDOFFS', tags: ['AI', 'Product', 'Design Tooling'], status: 'IN_PROGRESS', revealed: true },
  { id: '02', codename: 'REDACTED_02', tags: ['UX Research', 'Mobile'], status: 'DRAFTING', revealed: false },
  { id: '03', codename: 'REDACTED_03', tags: ['Brand', 'Growth'], status: 'DRAFTING', revealed: false },
];

export default function CaseStudies() {
  const [, navigate] = useLocation();
  const [visible, setVisible] = useState(false);
  const [shownLines, setShownLines] = useState<number[]>([]);
  const [progressValues, setProgressValues] = useState(PROGRESS_STEPS.map(() => 0));
  const [scanDone, setScanDone] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [cursorBlink, setCursorBlink] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;

    BOOT_LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        setShownLines(prev => [...prev, i]);
      }, line.delay + 300);
      timerRef.current.push(t);
    });

    const progressStart = setTimeout(() => {
      PROGRESS_STEPS.forEach((step, i) => {
        const t = setTimeout(() => {
          setProgressValues(prev => {
            const next = [...prev];
            next[i] = step.pct;
            return next;
          });
        }, i * 200);
        timerRef.current.push(t);
      });
    }, 2800);
    timerRef.current.push(progressStart);

    const scanDoneTimer = setTimeout(() => setScanDone(true), 2700);
    timerRef.current.push(scanDoneTimer);

    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 120);
    }, 4500);

    const cursorInterval = setInterval(() => {
      setCursorBlink(v => !v);
    }, 530);

    return () => {
      timerRef.current.forEach(clearTimeout);
      clearInterval(glitchInterval);
      clearInterval(cursorInterval);
    };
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
          <span className="text-[11px] border border-border/50 px-2 py-1 rounded-sm text-muted-foreground/40">v5.0.1</span>
        </div>

        {/* Boot terminal */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-8`} style={{ transitionDelay: '100ms' }}>
          <div className="border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden">
            <div className="flex items-center border-b border-border/40 px-4 py-2 bg-[#111]">
              <div className="flex items-center gap-1.5 mr-auto">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-muted-foreground/40 mx-auto">case_studies — boot.log</span>
              <div className="ml-auto w-16" />
            </div>

            <div className="p-5 min-h-[180px]">
              <div className="space-y-1 text-[12px]">
                {BOOT_LINES.map((line, i) => (
                  <div
                    key={i}
                    className={`transition-all duration-300 ${shownLines.includes(i) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'} ${line.color}`}
                  >
                    <span className="text-[#e8643a]/50 mr-2">$</span>{line.text}
                  </div>
                ))}
                {scanDone && (
                  <div className="flex items-center gap-1 mt-1 text-[12px] text-foreground/40">
                    <span className="text-[#e8643a]/50">$</span>
                    <span className={`text-[#e8643a] transition-opacity duration-100 ${cursorBlink ? 'opacity-100' : 'opacity-0'}`}>▌</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Coming soon hero */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-8`} style={{ transitionDelay: '200ms' }}>
          <div className="terminal-window rounded-sm bg-[#101010] overflow-hidden border border-border/60">
            <div className="flex items-center gap-3 px-6 pt-5 pb-4">
              <div className="w-4 border-t border-[#e8643a]" />
              <span className="text-[11px] font-bold text-[#e8643a] tracking-widest shrink-0">CASE_STUDIES.SH</span>
              <div className="flex-1 border-t border-[#e8643a]/20" />
            </div>

            <div className="px-6 pb-8 text-center">
              <div
                className={`text-[3.5rem] md:text-[5rem] font-black tracking-tight leading-none mb-3 transition-all duration-100 select-none ${
                  glitchActive ? 'text-[#e8643a] translate-x-[2px]' : 'text-foreground'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                COMING
              </div>
              <div
                className={`text-[3.5rem] md:text-[5rem] font-black tracking-tight leading-none mb-6 transition-all duration-100 select-none ${
                  glitchActive ? 'text-foreground -translate-x-[2px]' : 'text-[#e8643a]'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                SOON
              </div>
              <p className="text-[13px] text-foreground/50 max-w-md mx-auto leading-relaxed">
                Deep-dives into the design decisions, research processes, and problem-solving behind the work. Currently being written.
              </p>
            </div>
          </div>
        </div>

        {/* Progress trackers */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-8`} style={{ transitionDelay: '300ms' }}>
          <div className="border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden">
            <div className="px-5 pt-4 pb-2 border-b border-border/30">
              <span className="text-[11px] text-[#e8643a] font-bold tracking-widest">PRODUCTION STATUS</span>
            </div>
            <div className="p-5 space-y-4">
              {PROGRESS_STEPS.map((step, i) => (
                <div key={step.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] text-foreground/60 tracking-wider">{step.label.toUpperCase()}</span>
                    <span className="text-[11px] text-[#e8643a]/70">{progressValues[i]}%</span>
                  </div>
                  <div className="h-[3px] bg-border/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#e8643a] rounded-full transition-all duration-[1200ms] ease-out"
                      style={{ width: `${progressValues[i]}%`, transitionDelay: `${i * 150}ms` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Redacted teasers */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-8`} style={{ transitionDelay: '420ms' }}>
          <div className="border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden">
            <div className="px-5 pt-4 pb-2 border-b border-border/30 flex items-center justify-between">
              <span className="text-[11px] text-[#e8643a] font-bold tracking-widest">QUEUED STUDIES</span>
              <span className="text-[10px] text-muted-foreground/40">{TEASER_STUDIES.length} items</span>
            </div>
            <div className="divide-y divide-border/20">
              {TEASER_STUDIES.map((study, i) => (
                <div
                  key={study.id}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className={`px-5 py-4 transition-colors cursor-default ${hovered === i ? 'bg-[#e8643a]/[0.04]' : ''}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className={`text-[11px] shrink-0 mt-0.5 ${study.revealed ? 'text-[#e8643a]/50' : 'text-muted-foreground/30'}`}>{study.id}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          {study.revealed ? (
                            <span
                              className={`text-[13px] font-bold leading-snug transition-colors duration-200 ${
                                hovered === i ? 'text-[#e8643a]' : 'text-foreground/90'
                              }`}
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {study.codename}
                            </span>
                          ) : (
                            <>
                              <span
                                className={`text-[13px] font-bold tracking-widest transition-all duration-200 select-none ${
                                  hovered === i ? 'text-[#e8643a]/60 blur-[3px]' : 'text-foreground/20 blur-[5px]'
                                }`}
                              >
                                {study.codename}
                              </span>
                              {hovered === i && (
                                <span className="text-[10px] text-[#e8643a]/50 border border-[#e8643a]/20 px-1.5 py-0.5 rounded-sm animate-pulse">
                                  CLASSIFIED
                                </span>
                              )}
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {study.tags.map(tag => (
                            <span key={tag} className={`text-[10px] border px-1.5 py-0.5 rounded-sm ${study.revealed ? 'text-foreground/50 border-border/50' : 'text-muted-foreground/40 border-border/30'}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] shrink-0 px-2 py-1 rounded-sm border font-bold tracking-wider ${
                      study.status === 'IN_PROGRESS'
                        ? 'text-yellow-400/70 border-yellow-400/20 bg-yellow-400/5'
                        : 'text-muted-foreground/30 border-border/30'
                    }`}>
                      {study.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notify CTA */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-10`} style={{ transitionDelay: '540ms' }}>
          <div className="border border-border/40 rounded-sm bg-[#0d0d0d] px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[12px] text-foreground/70 leading-relaxed">
                Want to be notified when case studies drop?
              </p>
              <p className="text-[11px] text-muted-foreground/40 mt-0.5">
                Follow along on Substack — that's where they'll land first.
              </p>
            </div>
            <a
              href="https://substack.com/@thatgidi?r=4kv1zz&utm_medium=ios&utm_source=stories&shareImageVariant=blur"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 border border-[#e8643a] text-[#e8643a] px-4 py-2 text-[11px] font-bold tracking-widest hover:bg-[#e8643a]/10 transition-colors rounded-sm whitespace-nowrap"
            >
              FOLLOW ON SUBSTACK →
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
