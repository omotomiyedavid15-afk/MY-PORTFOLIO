import { useEffect, useRef, useState } from 'react';

export function ContactSection({ autoVisible = false }: { autoVisible?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [inputVal, setInputVal] = useState('');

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
    <section id="info_contact" ref={sectionRef} className="mt-6 mb-10" data-testid="section-contact">
      {/* Section header */}
      <div className={`fade-up ${visible ? 'visible' : ''} flex items-center gap-2 mb-4`}>
        <span className="text-[#e8643a]/70">&gt;</span>
        <span className="text-[14px] text-foreground/60">/ Contact</span>
        <span className="text-[12px] text-muted-foreground/40">// Reach out and say hello</span>
      </div>

      <div className={`fade-up ${visible ? 'visible' : ''} border border-border/50 rounded-sm bg-[#0d0d0d] overflow-hidden`} style={{ transitionDelay: '100ms' }}>
        {/* File header */}
        <div className="px-4 py-2 border-b border-border/40 flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground/50">~/portfolio/contact.md</span>
          <span className="text-[9px] border border-border/30 px-1 rounded-sm text-muted-foreground/40">markdown</span>
        </div>

        <div className="p-5 space-y-5">
          {/* Bio */}
          <div>
            <div className="text-[#e8643a]/80 text-[12px] mb-2"># Evgeny Shkuratov</div>
            <div className="text-[11px] text-muted-foreground/50 mb-3">Lead Product Designer · Design Thinker</div>
            <p className="text-[13px] text-foreground/70 leading-relaxed max-w-xl">
              I help ambitious founders and businesses turn complex problems into clear, elegant, and profitable solutions. Currently building the future of design systems at{' '}
              <a href="https://skr.design" target="_blank" rel="noopener noreferrer" className="text-[#e8643a] hover:underline">skr.design</a>.
            </p>
          </div>

          {/* Contact links */}
          <div>
            <div className="text-[11px] text-muted-foreground/40 mb-3">## Reach out</div>
            <div className="space-y-2">
              {[
                { label: 'linkedin', value: 'linkedin.com/in/evgeny-shkuratov-b34a99174/', href: 'https://linkedin.com/in/evgeny-shkuratov-b34a99174/', testid: 'contact-linkedin' },
                { label: 'email', value: 'shkuratovdesigner@gmail.com', href: 'mailto:shkuratovdesigner@gmail.com', testid: 'contact-email' },
                { label: 'cal.com', value: 'cal.com/shkuratov-design/45min', href: 'https://cal.com/shkuratov-design/45min', testid: 'contact-cal' },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-3 text-[12px] font-mono">
                  <span className="text-muted-foreground/40 w-14 shrink-0">{c.label}:</span>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={c.testid}
                    className="text-[#e8643a]/80 hover:text-[#e8643a] hover:underline truncate transition-colors"
                  >
                    {c.value}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive prompt */}
          <div className="border-t border-border/30 pt-4">
            <div className="flex items-center gap-2 border border-border/40 rounded-sm px-3 py-2 bg-black/30 focus-within:border-[#e8643a]/50 transition-colors">
              <span className="text-[#e8643a]/60 text-[12px]">$</span>
              <input
                type="text"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder="send_message --to=evgeny"
                data-testid="contact-input"
                className="flex-1 bg-transparent text-[12px] text-foreground placeholder:text-muted-foreground/30 outline-none font-mono"
              />
              <span className="cursor-blink text-[#e8643a]/40 text-[13px]">_</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`fade-up ${visible ? 'visible' : ''} mt-8 pt-4 border-t border-border/30 flex items-center justify-between text-[10px] text-muted-foreground/30`} style={{ transitionDelay: '300ms' }}>
        <span>© {new Date().getFullYear()} Evgeny Shkuratov</span>
        <div className="flex items-center gap-4">
          <span>v5.0.1</span>
          <span className="text-[#e8643a]/30">exit 0</span>
        </div>
      </div>
    </section>
  );
}
