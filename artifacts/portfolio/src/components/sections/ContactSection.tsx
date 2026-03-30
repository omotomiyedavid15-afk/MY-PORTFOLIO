import { useEffect, useRef, useState } from 'react';

const CONTACTS = [
  { label: 'linkedin', value: 'linkedin.com/in/evgeny-shkuratov-b34a99174/', href: 'https://linkedin.com/in/evgeny-shkuratov-b34a99174/', color: 'text-sky-400', icon: '◈' },
  { label: 'email', value: 'shkuratovdesigner@gmail.com', href: 'mailto:shkuratovdesigner@gmail.com', color: 'text-amber-400', icon: '◈' },
  { label: 'cal.com', value: 'cal.com/shkuratov-design/45min', href: 'https://cal.com/shkuratov-design/45min', color: 'text-green-400', icon: '◈' },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputVal.trim()) {
      setSubmitted(true);
    }
    if (e.key === 'Escape') {
      setInputVal('');
    }
  };

  return (
    <section id="info_contact" ref={sectionRef} className="px-0" data-testid="section-contact">

      {/* Human message */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50`}>
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center text-[9px] text-white font-bold shrink-0 mt-0.5">H</div>
          <div className="flex-1">
            <div className="text-[11px] text-muted-foreground mb-1">Human</div>
            <p className="text-[13px] text-foreground">
              Who's the person behind all this? How do I reach you?
            </p>
          </div>
        </div>
      </div>

      {/* Claude response */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50 bg-white/[0.015]`} style={{ transitionDelay: '100ms' }}>
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-[9px] text-black font-bold shrink-0 mt-0.5">A</div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-muted-foreground mb-3">Claude</div>

            {/* Tool use */}
            <div className={`fade-up ${visible ? 'visible' : ''} flex items-center gap-2 text-[11px] mb-3 border border-amber-500/20 rounded px-3 py-1.5 bg-amber-500/5 w-fit`} style={{ transitionDelay: '200ms' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
              <span className="text-amber-400/80">read_file</span>
              <span className="text-muted-foreground/50">·</span>
              <code className="text-muted-foreground text-[10px]">~/portfolio/contact.md</code>
            </div>

            {/* Bio in code block */}
            <div className={`fade-up ${visible ? 'visible' : ''} border border-border/60 rounded bg-black/20 overflow-hidden mb-4`} style={{ transitionDelay: '300ms' }}>
              <div className="px-3 py-1.5 border-b border-border/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground/50 text-[10px]">contact.md</span>
                </div>
                <span className="text-muted-foreground/30 text-[10px]">markdown</span>
              </div>
              <div className="px-4 py-4 text-[12px] font-mono leading-relaxed">
                <div className="text-amber-400/80 mb-1"># Evgeny Shkuratov</div>
                <div className="text-muted-foreground/60 mb-3">Lead Product Designer · Design Thinker</div>
                <div className="text-foreground/70 text-[11px] leading-relaxed mb-4">
                  I help ambitious founders and businesses turn complex problems into clear, elegant, and profitable solutions. Currently building the future of design systems at{' '}
                  <span className="text-sky-400">skr.design</span>.
                </div>
                <div className="border-t border-border/40 pt-3 mt-2">
                  <div className="text-muted-foreground/50 text-[10px] mb-2">## Contact</div>
                  <div className="space-y-1.5">
                    {CONTACTS.map(c => (
                      <div key={c.label} className="flex items-center gap-2">
                        <span className="text-muted-foreground/40 text-[10px] w-14 shrink-0">{c.label}:</span>
                        <a
                          href={c.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`contact-${c.label}`}
                          className={`${c.color} text-[11px] hover:underline truncate`}
                        >
                          {c.value}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className={`fade-up ${visible ? 'visible' : ''} text-[13px] text-foreground/70 leading-relaxed`} style={{ transitionDelay: '500ms' }}>
              Best entry point is LinkedIn or booking a 45-minute discovery call. I respond to every serious inquiry.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive prompt at end */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50`} style={{ transitionDelay: '600ms' }}>
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center text-[9px] text-white font-bold shrink-0">H</div>
          <div className="flex-1">
            <div className="text-[11px] text-muted-foreground mb-1">Human</div>
            {submitted ? (
              <div className="text-[13px] text-foreground/70">{inputVal}</div>
            ) : (
              <div className="flex items-center gap-2 border border-border/40 rounded px-3 py-2 bg-black/20 focus-within:border-amber-500/40 transition-colors">
                <span className="text-amber-400 text-[12px]">❯</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask Evgeny anything..."
                  data-testid="contact-input"
                  className="flex-1 bg-transparent text-[12px] text-foreground placeholder:text-muted-foreground/40 outline-none font-mono"
                />
                <span className="text-muted-foreground/30 text-[10px]">↵</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {submitted && (
        <div className="px-4 py-4 bg-white/[0.015]">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-[9px] text-black font-bold shrink-0 mt-0.5">A</div>
            <div className="flex-1">
              <div className="text-[11px] text-muted-foreground mb-1">Claude</div>
              <p className="text-[13px] text-foreground/80">
                Reach out via{' '}
                <a href="https://linkedin.com/in/evgeny-shkuratov-b34a99174/" className="text-sky-400 hover:underline" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                {' '}or{' '}
                <a href="https://cal.com/shkuratov-design/45min" className="text-green-400 hover:underline" target="_blank" rel="noopener noreferrer">book a call</a>
                . Evgeny reads everything.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="px-4 py-3 text-[10px] text-muted-foreground/30 font-mono flex items-center justify-between border-t border-border/30 mt-4">
        <span>© {new Date().getFullYear()} Evgeny Shkuratov</span>
        <span>Based in the Internet · v5.0.1</span>
      </div>

    </section>
  );
}
