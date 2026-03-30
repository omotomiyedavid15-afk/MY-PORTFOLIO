import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;

    // Split text into characters
    const text = new SplitType(headlineRef.current, { types: 'chars,words,lines' });
    
    // Initial animation sequence
    const tl = gsap.timeline();

    // Reset chars for animation
    gsap.set(text.chars, { y: 100, opacity: 0 });
    gsap.set('.hero-fade-in', { y: 20, opacity: 0 });

    tl.to(text.chars, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.02,
      ease: 'power4.out',
      delay: 0.2
    })
    .to('.hero-fade-in', {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    }, "-=0.8");

    return () => {
      text.revert();
    };
  }, []);

  return (
    <section 
      id="main" 
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-center px-8 pt-32 pb-20 overflow-hidden"
    >
      <div className="bg-noise" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center">
        <div className="hero-fade-in inline-flex items-center gap-3 mb-8 w-fit border border-white/10 rounded-full px-4 py-1.5 bg-white/5 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Design Thinking 10.5 - Shkuratov Pro</span>
        </div>

        <h1 
          ref={headlineRef}
          className="text-[clamp(3.5rem,8vw,8rem)] leading-[1.1] font-serif italic text-white mb-6 max-w-[15ch]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
        >
          Hello, stranger!<br />Ready to explore?
        </h1>

        <div className="hero-fade-in mt-4 mb-20 flex items-center">
          <p className="font-mono text-sm md:text-base text-muted-foreground border-l border-white/20 pl-4 py-1">
            <span className="text-white/30 mr-2">~</span>
            <span className="typing-animation inline-block border-r-2 border-accent pr-1">/Users/needs/solutions</span>
          </p>
        </div>

        <div className="hero-fade-in grid grid-cols-1 md:grid-cols-3 gap-6 mt-auto">
          <div className="p-6 border border-white/5 bg-card/50 backdrop-blur-sm flex flex-col gap-4 group hover:bg-white/5 transition-colors cursor-none" data-cursor-hover data-testid="hero-activity-1">
            <div className="text-[10px] font-mono text-muted-foreground uppercase">Latest Launch</div>
            <div className="text-lg text-white/90 font-medium">skr.design</div>
            <p className="text-sm text-muted-foreground mt-auto">A design system for modern products</p>
          </div>
          <div className="p-6 border border-white/5 bg-card/50 backdrop-blur-sm flex flex-col gap-4 group hover:bg-white/5 transition-colors cursor-none" data-cursor-hover data-testid="hero-activity-2">
            <div className="text-[10px] font-mono text-muted-foreground uppercase">New Video</div>
            <div className="text-lg text-white/90 font-medium">4 Deadly Stages Every Founder Must Survive</div>
            <p className="text-sm text-muted-foreground mt-auto">YouTube Content</p>
          </div>
          <div className="p-6 border border-white/5 bg-card/50 backdrop-blur-sm flex flex-col gap-4 group hover:bg-white/5 transition-colors cursor-none" data-cursor-hover data-testid="hero-activity-3">
            <div className="text-[10px] font-mono text-muted-foreground uppercase">New Client</div>
            <div className="text-lg text-white/90 font-medium">Andrew White</div>
            <p className="text-sm text-muted-foreground mt-auto">Executive Coaching Platform</p>
          </div>
        </div>
      </div>

      <div className="hero-fade-in absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
