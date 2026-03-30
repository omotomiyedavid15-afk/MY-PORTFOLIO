import { useEffect, useRef, useState } from 'react';

const TYPEWRITER_TEXT = '/Users/needs/solutions';

function TypewriterText() {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const delay = 800;
    const speed = 55;

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(TYPEWRITER_TEXT.slice(0, i));
        if (i >= TYPEWRITER_TEXT.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <span className="text-amber-400">
      {displayed}
      {!done && <span className="terminal-cursor" />}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="main" ref={sectionRef} className="px-0" data-testid="section-main">

      {/* Human message */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50`}>
        <div className="flex items-start gap-3">
          <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
            <div className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center text-[9px] text-white font-bold">H</div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-muted-foreground mb-1">Human</div>
            <p className="text-[13px] text-foreground leading-relaxed">
              Hello, stranger! Ready to explore? Who are you and what do you do?
            </p>
          </div>
        </div>
      </div>

      {/* Claude response */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50 bg-white/[0.015]`} style={{ transitionDelay: '200ms' }}>
        <div className="flex items-start gap-3">
          <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
            <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-[9px] text-black font-bold">A</div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] text-muted-foreground mb-1">Claude</div>

            {/* Tool use indicator */}
            <div className={`fade-up ${visible ? 'visible' : ''} flex items-center gap-2 text-[11px] text-muted-foreground mb-3 border border-amber-500/20 rounded px-3 py-1.5 bg-amber-500/5 w-fit`} style={{ transitionDelay: '350ms' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
              <span className="text-amber-400/80">bash</span>
              <span className="text-muted-foreground/50">·</span>
              <code className="text-muted-foreground">cat README.md</code>
            </div>

            {/* Response content */}
            <div className={`fade-up ${visible ? 'visible' : ''} space-y-3 text-[13px] leading-relaxed`} style={{ transitionDelay: '500ms' }}>
              <p className="text-foreground/90">
                I'm <span className="text-amber-400 font-medium">Evgeny Shkuratov</span> — Lead Product Designer & Design Thinker. I help ambitious founders and businesses turn complex problems into clear, elegant solutions.
              </p>

              {/* Code-style path display */}
              <div className="border border-border/60 rounded bg-black/30 px-4 py-3 font-mono text-[12px] mt-2">
                <div className="flex items-center gap-2 text-muted-foreground/50 mb-2 text-[10px]">
                  <span>●</span>
                  <span>Terminal</span>
                </div>
                <div className="text-muted-foreground">
                  <span className="text-green-400">evgeny@mbp</span>
                  <span className="text-muted-foreground/50">:</span>
                  <span className="text-sky-400">~</span>
                  <span className="text-muted-foreground/50">$ </span>
                  <TypewriterText />
                </div>
              </div>

              {/* Metadata tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {['Design Thinking 10.5', 'Shkuratov Pro', 'Lead Product Designer', 'v5.0.1'].map(tag => (
                  <span key={tag} className="text-[10px] border border-border/60 px-2 py-0.5 rounded text-muted-foreground bg-white/3 hover:border-amber-500/30 hover:text-amber-400/80 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity as tool output */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-3 border-b border-border/50`} style={{ transitionDelay: '700ms' }}>
        <div className="flex items-start gap-3">
          <div className="w-5 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="border border-border/60 rounded bg-black/20 overflow-hidden text-[12px] font-mono">
              <div className="px-3 py-1.5 border-b border-border/40 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-muted-foreground/70 text-[10px]">Recent Activity</span>
              </div>
              <div className="divide-y divide-border/30">
                {[
                  { label: 'Launched', value: 'skr.design', tag: 'product', color: 'text-sky-400' },
                  { label: 'New video', value: '4 Deadly Stages Every Founder Must Survive', tag: 'content', color: 'text-purple-400' },
                  { label: 'New client', value: 'Andrew White', tag: 'client', color: 'text-green-400' },
                ].map((item, i) => (
                  <div key={i} className="px-3 py-2 flex items-center gap-3 hover:bg-white/3 transition-colors" data-testid={`activity-item-${i}`}>
                    <span className="text-muted-foreground/50 text-[10px] w-16 shrink-0">{item.label}</span>
                    <span className={`${item.color} text-[11px] flex-1 truncate`}>{item.value}</span>
                    <span className="text-[9px] border border-border/40 px-1.5 py-0.5 rounded text-muted-foreground/50 shrink-0">{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
