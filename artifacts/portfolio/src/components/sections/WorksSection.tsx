import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';

const PROJECTS = [
  { id: '01', name: 'skr.design', type: 'Design System Platform', year: '2023', color: 'from-blue-500/20 to-purple-500/20' },
  { id: '02', name: 'Redesigning AI Apps', type: 'AI Product Redesign Series', year: '2023', color: 'from-emerald-500/20 to-teal-500/20' },
  { id: '03', name: 'Andrew White', type: 'Executive Coaching Platform', year: '2024', color: 'from-orange-500/20 to-red-500/20' },
  { id: '04', name: 'Design Thinking 10.5', type: 'Course Platform', year: '2022', color: 'from-pink-500/20 to-rose-500/20' },
  { id: '05', name: 'Shkuratov Pro', type: 'Creator Membership Platform', year: '2024', color: 'from-indigo-500/20 to-cyan-500/20' },
  { id: '06', name: 'UX for Founders', type: 'Educational Product', year: '2023', color: 'from-amber-500/20 to-yellow-500/20' },
];

export function WorksSection() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const thumbnailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!thumbnailRef.current || !hoveredProject) return;
      
      gsap.to(thumbnailRef.current, {
        x: e.clientX - 150, // center thumbnail (300px width)
        y: e.clientY - 100, // center thumbnail (200px height)
        duration: 0.4,
        ease: 'power3.out'
      });
    };

    if (hoveredProject) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [hoveredProject]);

  return (
    <section id="works" className="py-32 px-8 min-h-screen relative" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 section-reveal opacity-0 translate-y-10">
          <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-muted-foreground mb-4">/ Works</h2>
          <p className="text-xl md:text-3xl font-serif italic text-white/80">Case Studies: Real Projects, Real Results</p>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id}
              className="group relative border-b border-white/10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-500 hover:bg-white/[0.02] cursor-none section-reveal opacity-0 translate-y-10"
              style={{ transitionDelay: `${index * 50}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              data-cursor-hover
              data-testid={`work-project-${project.id}`}
            >
              <div className="flex items-center gap-8 md:gap-16">
                <span className="text-xs md:text-sm font-mono text-muted-foreground w-8">
                  {project.id}
                </span>
                <h3 className="text-3xl md:text-5xl font-serif text-white/90 group-hover:text-white transition-colors">
                  {project.name}
                </h3>
              </div>
              
              <div className="flex items-center justify-between md:justify-end gap-16 md:w-1/3">
                <span className="text-sm text-muted-foreground">{project.type}</span>
                <span className="text-xs font-mono text-white/40">{project.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Thumbnail */}
      <div 
        ref={thumbnailRef}
        className={`fixed top-0 left-0 w-[300px] h-[200px] pointer-events-none z-40 overflow-hidden transition-opacity duration-300 ${
          hoveredProject ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {PROJECTS.map((project) => (
          <div 
            key={`thumb-${project.id}`}
            className={`absolute inset-0 bg-gradient-to-br ${project.color} backdrop-blur-3xl border border-white/10 transition-opacity duration-300 ${
              hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
