export function ContactSection() {
  return (
    <section id="info_contact" className="py-32 px-8 min-h-screen flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
        <div className="mb-24 section-reveal opacity-0 translate-y-10">
          <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-muted-foreground mb-4">/ Info_Contact</h2>
          <p className="text-xl md:text-3xl font-serif italic text-white/80">The Person Behind the Products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 flex-1">
          <div className="section-reveal opacity-0 translate-y-10">
            <h3 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8">
              Evgeny<br />Shkuratov
            </h3>
            <p className="text-xl text-muted-foreground max-w-md leading-relaxed font-light">
              Lead Product Designer. Design Thinker. I help ambitious founders and businesses turn complex problems into clear, elegant, and profitable solutions.
            </p>
            
            <div className="mt-16 flex flex-col gap-6">
              <div className="text-sm font-mono text-white/40 uppercase tracking-wider">Currently</div>
              <p className="text-white/80 text-lg border-l border-accent/50 pl-4 py-1">
                Building the future of design systems at <span className="text-white font-medium">skr.design</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center section-reveal opacity-0 translate-y-10" style={{ transitionDelay: '100ms' }}>
            <div className="flex flex-col gap-6">
              <a 
                href="https://linkedin.com/in/evgeny-shkuratov-b34a99174/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-white/40 transition-colors cursor-none"
                data-cursor-hover
                data-testid="contact-linkedin"
              >
                <span className="text-2xl font-serif text-white/80 group-hover:text-white transition-colors">LinkedIn</span>
                <span className="text-muted-foreground group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300">↗</span>
              </a>
              
              <a 
                href="mailto:shkuratovdesigner@gmail.com" 
                className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-white/40 transition-colors cursor-none"
                data-cursor-hover
                data-testid="contact-email"
              >
                <span className="text-2xl font-serif text-white/80 group-hover:text-white transition-colors">Email</span>
                <span className="text-muted-foreground group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300">↗</span>
              </a>
              
              <a 
                href="https://cal.com/shkuratov-design/45min" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-white/40 transition-colors cursor-none"
                data-cursor-hover
                data-testid="contact-book-call"
              >
                <span className="text-2xl font-serif text-white/80 group-hover:text-white transition-colors">Book a Call</span>
                <span className="text-muted-foreground group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-white/30 px-8 pb-8 section-reveal opacity-0 translate-y-10">
        <p>© {new Date().getFullYear()} Evgeny Shkuratov. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span>v5.0.1</span>
          <span>Based in the Internet</span>
        </div>
      </footer>
    </section>
  );
}
