import { Layout } from '@/components/Layout';

export default function About() {
  return (
    <Layout>
      <section className="mt-6" data-testid="section-about">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[#e8643a]/70">&gt;</span>
          <span className="text-[14px] text-foreground/60">/ About</span>
          <span className="text-[12px] text-muted-foreground/40">// The designer behind the work</span>
        </div>

        {/* Terminal bio block */}
        <div className="border border-border/50 rounded-sm bg-[#0d0d0d] overflow-hidden">
          <div className="px-4 py-2 border-b border-border/40 flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground/50">~/portfolio/about.md</span>
            <span className="text-[9px] border border-border/30 px-1 rounded-sm text-muted-foreground/40">markdown</span>
          </div>

          <div className="p-5 space-y-6">
            {/* Identity */}
            <div>
              <div className="text-[#e8643a]/80 text-[12px] mb-2"># Evgeny Shkuratov</div>
              <div className="text-[11px] text-muted-foreground/50 mb-3">Lead Product Designer · Design Thinker · Founder</div>
              <p className="text-[13px] text-foreground/75 leading-relaxed max-w-xl">
                I help ambitious founders and businesses turn complex problems into clear, elegant, and profitable solutions. For over a decade I've been at the intersection of design, strategy, and technology — obsessed with systems that scale.
              </p>
            </div>

            {/* Stack / skills */}
            <div>
              <div className="text-[11px] text-muted-foreground/40 mb-3">## Stack</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { label: 'Design Systems', tag: 'expert' },
                  { label: 'Product Strategy', tag: 'expert' },
                  { label: 'UX Research', tag: 'advanced' },
                  { label: 'Figma', tag: 'expert' },
                  { label: 'Design Thinking', tag: 'expert' },
                  { label: 'Framer', tag: 'advanced' },
                  { label: 'Webflow', tag: 'advanced' },
                  { label: 'Notion', tag: 'advanced' },
                  { label: 'TypeScript', tag: 'learning' },
                ].map(skill => (
                  <div key={skill.label} className="flex items-center justify-between border border-border/40 rounded-sm px-3 py-2 bg-black/20">
                    <span className="text-[11px] text-foreground/70">{skill.label}</span>
                    <span className={`text-[9px] font-bold ml-2 shrink-0 ${
                      skill.tag === 'expert' ? 'text-green-500' :
                      skill.tag === 'advanced' ? 'text-[#e8643a]' : 'text-yellow-500'
                    }`}>
                      [{skill.tag}]
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <div className="text-[11px] text-muted-foreground/40 mb-3">## Timeline</div>
              <div className="space-y-2">
                {[
                  { year: '2024', event: 'Launched Shkuratov Pro membership platform' },
                  { year: '2023', event: 'Founded skr.design — design system platform' },
                  { year: '2022', event: 'Published Design Thinking 10.5 course' },
                  { year: '2020', event: 'Became Lead Product Designer' },
                  { year: '2014', event: 'Started career in product design' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 text-[12px] font-mono">
                    <span className="text-[#e8643a]/60 shrink-0 w-10">{item.year}</span>
                    <span className="text-muted-foreground/40 shrink-0">—</span>
                    <span className="text-foreground/65">{item.event}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shell prompt */}
            <div className="border-t border-border/30 pt-4">
              <div className="text-[11px] text-muted-foreground/30 flex items-center gap-2">
                <span className="text-[#e8643a]/40">$</span>
                <span>cat about.md | grep --color=always "design"</span>
                <span className="text-[#e8643a]/40 ml-2">12 matches</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
