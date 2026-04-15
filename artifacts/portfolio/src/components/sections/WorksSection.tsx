import { useEffect, useRef, useState } from 'react';

const PROJECTS = [
  { id: '01', name: 'helpuse.app', type: 'Mobile App · Security', year: '2025', status: 'LIVE', statusColor: 'text-green-500', url: 'https://helpulse.app/' },
  { id: '02', name: 'GidiGroove', type: 'Hospitality', year: '2026', status: 'LIVE', statusColor: 'text-green-500', url: 'https://www.gidigroove.com/' },
  { id: '03', name: 'Flowforge', type: 'Design Tool', year: '2024', status: 'LIVE', statusColor: 'text-green-500', url: 'https://floworge-app-tas1.vercel.app' },
  { id: '04', name: 'GradrAi', type: 'SaaS · Education', year: '2025', status: 'UPDATING', statusColor: 'text-yellow-500', url: null },
  { id: '05', name: 'Pawpet', type: 'Mobile App · E-Commerce', year: '2026', status: 'IN DEV', statusColor: 'text-yellow-500', url: null },
];

export function WorksSection({ autoVisible = false }: { autoVisible?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (autoVisible) {
      const t = setTimeout(() => setVisible(true), 60);
      return () => clearTimeout(t);
    }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [autoVisible]);

  return (
    <section id="works" ref={sectionRef} className="mt-6" data-testid="section-works">
      {/* Section header */}
      <div className={`fade-up ${visible ? 'visible' : ''} flex items-center gap-2 mb-4`}>
        <span className="text-[#e8643a]/70">&gt;</span>
        <span className="text-[14px] text-foreground/60">/ Works</span>
        <span className="text-[12px] text-muted-foreground/40">// Case studies: real projects, real results</span>
      </div>

      {/* Terminal-style output block */}
      <div className={`fade-up ${visible ? 'visible' : ''} border border-border/50 rounded-sm bg-[#0d0d0d] overflow-hidden`} style={{ transitionDelay: '100ms' }}>
        {/* Header row */}
        <div className="px-4 py-2 border-b border-border/40 flex items-center gap-3 text-[10px] text-muted-foreground/40 uppercase tracking-wider">
          <span className="w-6">#</span>
          <span className="flex-1">PROJECT_NAME</span>
          <span className="w-40 hidden sm:block">TYPE</span>
          <span className="w-14 text-right hidden md:block">YEAR</span>
          <span className="w-14 text-right">STATUS</span>
        </div>

        {/* Project rows */}
        {PROJECTS.map((project, i) => (
          <div
            key={project.id}
            className={`fade-up ${visible ? 'visible' : ''} flex items-center gap-3 px-4 py-3 border-b border-border/20 last:border-0 transition-colors ${
              project.url ? 'cursor-pointer' : 'cursor-default'
            } ${hoveredIdx === i ? 'bg-[#e8643a]/5' : 'hover:bg-white/[0.02]'}`}
            style={{ transitionDelay: `${150 + i * 60}ms` }}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => project.url && window.open(project.url, '_blank', 'noopener,noreferrer')}
            data-testid={`work-project-${project.id}`}
          >
            <span className="w-6 text-[11px] text-muted-foreground/40 shrink-0">{project.id}</span>
            <span className={`flex-1 text-[13px] font-medium min-w-0 truncate transition-colors ${
              hoveredIdx === i ? 'text-[#e8643a]' : 'text-foreground/85'
            }`}>
              {hoveredIdx === i && <span className="text-[#e8643a] mr-1">&gt;</span>}
              {project.name}
            </span>
            <span className="w-40 text-[11px] text-muted-foreground/50 hidden sm:block shrink-0">{project.type}</span>
            <span className="w-14 text-[11px] text-muted-foreground/40 text-right hidden md:block shrink-0">{project.year}</span>
            <span className={`w-14 text-[10px] font-bold text-right shrink-0 ${project.statusColor}`}>
              [{project.status}]
            </span>
          </div>
        ))}
      </div>

      {/* Shell prompt line */}
      <div className={`fade-up ${visible ? 'visible' : ''} mt-2 text-[11px] text-muted-foreground/30 flex items-center gap-2`} style={{ transitionDelay: '600ms' }}>
        <span className="text-[#e8643a]/40">$</span>
        <span>ls -la works/ | grep LIVE</span>
        <span className="text-green-500/60 ml-2">3 results</span>
      </div>
    </section>
  );
}
