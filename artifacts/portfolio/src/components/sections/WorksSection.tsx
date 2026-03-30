import { useRef, useState, useEffect } from 'react';

const PROJECTS = [
  { id: '01', name: 'skr.design', type: 'Design System Platform', tags: ['design-system', 'saas'], year: '2023', color: 'text-sky-400', lines: 4820 },
  { id: '02', name: 'Redesigning AI Apps', type: 'AI Product Redesign Series', tags: ['ai', 'ux'], year: '2023', color: 'text-purple-400', lines: 2341 },
  { id: '03', name: 'Andrew White', type: 'Executive Coaching Platform', tags: ['coaching', 'platform'], year: '2024', color: 'text-green-400', lines: 1903 },
  { id: '04', name: 'Design Thinking 10.5', type: 'Course Platform', tags: ['education', 'course'], year: '2022', color: 'text-amber-400', lines: 3150 },
  { id: '05', name: 'Shkuratov Pro', type: 'Creator Membership Platform', tags: ['membership', 'content'], year: '2024', color: 'text-rose-400', lines: 2677 },
  { id: '06', name: 'UX for Founders', type: 'Educational Product', tags: ['education', 'founders'], year: '2023', color: 'text-cyan-400', lines: 1488 },
];

function ToolOutput() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const delays = [0, 300, 600, 900, 1200, 1500, 1800];
    const timers = delays.map((delay, i) =>
      setTimeout(() => setStep(s => Math.max(s, i + 1)), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="border border-border/60 rounded bg-black/20 overflow-hidden text-[12px] font-mono mb-4">
      <div className="px-3 py-1.5 border-b border-border/40 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
        <span className="text-muted-foreground/70 text-[10px]">bash</span>
        <span className="text-muted-foreground/40 text-[10px]">·</span>
        <span className="text-muted-foreground/70 text-[10px]">ls -la ~/portfolio/works/</span>
      </div>
      <div className="px-3 py-2 text-muted-foreground/60 text-[11px]">
        total {PROJECTS.length}
      </div>
    </div>
  );
}

export function WorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="works" ref={sectionRef} className="px-0" data-testid="section-works">

      {/* Human message */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50`}>
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center text-[9px] text-white font-bold shrink-0 mt-0.5">H</div>
          <div className="flex-1">
            <div className="text-[11px] text-muted-foreground mb-1">Human</div>
            <p className="text-[13px] text-foreground">
              Show me your case studies — real projects, real results.
            </p>
          </div>
        </div>
      </div>

      {/* Claude response with tool use */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50 bg-white/[0.015]`} style={{ transitionDelay: '100ms' }}>
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-[9px] text-black font-bold shrink-0 mt-0.5">A</div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-muted-foreground mb-2">Claude</div>

            {/* Tool use */}
            {visible && <ToolOutput />}

            {/* Projects list - terminal ls style */}
            <div className="border border-border/60 rounded bg-black/20 overflow-hidden">
              <div className="divide-y divide-border/30">
                {PROJECTS.map((project, i) => (
                  <div
                    key={project.id}
                    className={`px-3 py-2.5 flex items-center gap-3 cursor-default transition-colors ${
                      hoveredProject === project.id ? 'bg-white/5' : 'hover:bg-white/[0.03]'
                    } fade-up ${visible ? 'visible' : ''}`}
                    style={{ transitionDelay: `${200 + i * 80}ms` }}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    data-testid={`work-project-${project.id}`}
                  >
                    <span className="text-muted-foreground/40 text-[10px] w-5 shrink-0 select-none">{project.id}</span>
                    <span className="text-muted-foreground/50 text-[10px] shrink-0 hidden sm:inline">-rw-r--r--</span>
                    <span className="text-muted-foreground/40 text-[10px] shrink-0 hidden sm:inline w-8 text-right">{project.lines}</span>
                    <span className={`font-medium text-[12px] flex-1 min-w-0 truncate ${project.color}`}>
                      {project.name}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[9px] border border-border/40 px-1.5 py-0.5 rounded text-muted-foreground/50 hidden sm:inline">
                          {tag}
                        </span>
                      ))}
                      <span className="text-[10px] text-muted-foreground/40">{project.year}</span>
                      {hoveredProject === project.id && (
                        <span className="text-amber-400/60 text-[10px] ml-1">↗</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Response text */}
            <p className={`fade-up ${visible ? 'visible' : ''} text-[13px] text-foreground/70 mt-3 leading-relaxed`} style={{ transitionDelay: '800ms' }}>
              6 case studies across SaaS, AI, education, and coaching. Each one a system problem turned into a product solution.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
