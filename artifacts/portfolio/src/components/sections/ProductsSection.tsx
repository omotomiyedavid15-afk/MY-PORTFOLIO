import { useEffect, useRef, useState } from 'react';

const PRODUCTS = [
  {
    name: 'skr.design',
    type: 'Platform',
    desc: 'A design system for modern products. Everything you need to build faster and better.',
    lang: 'TypeScript',
    size: '4.2mb',
    color: 'text-sky-400',
    dot: 'bg-sky-400',
    href: 'https://skr.design',
    stars: '★ 247',
  },
  {
    name: 'Shkuratov Pro',
    type: 'Membership',
    desc: 'A membership for serious designers who want to level up their craft and business.',
    lang: 'Design',
    size: '∞',
    color: 'text-amber-400',
    dot: 'bg-amber-400',
    href: '#',
    stars: '★ 183',
  },
  {
    name: 'Design Thinking 10.5',
    type: 'Course',
    desc: '10.5 principles for building great things from scratch. For designers and founders.',
    lang: 'Notion',
    size: '1.1mb',
    color: 'text-green-400',
    dot: 'bg-green-400',
    href: '#',
    stars: '★ 512',
  },
  {
    name: '4 Deadly Stages',
    type: 'Content',
    desc: 'My latest deep-dive on YouTube: the lifecycle stages every founder must survive.',
    lang: 'Video',
    size: '38min',
    color: 'text-rose-400',
    dot: 'bg-rose-400',
    href: 'https://youtu.be/ijcQL4Dd0QY',
    stars: '★ 891',
  },
];

export function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="my_products" ref={sectionRef} className="px-0" data-testid="section-products">

      {/* Human message */}
      <div className={`fade-up ${visible ? 'visible' : ''} px-4 py-4 border-b border-border/50`}>
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center text-[9px] text-white font-bold shrink-0 mt-0.5">H</div>
          <div className="flex-1">
            <div className="text-[11px] text-muted-foreground mb-1">Human</div>
            <p className="text-[13px] text-foreground">
              What do you build when no one's watching?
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
              <span className="text-amber-400/80">bash</span>
              <span className="text-muted-foreground/50">·</span>
              <code className="text-muted-foreground text-[10px]">ls -la ~/portfolio/products/ --format=json | jq .</code>
            </div>

            {/* Products grid - GitHub repo card style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PRODUCTS.map((product, i) => (
                <a
                  key={product.name}
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`product-card-${i}`}
                  className={`fade-up ${visible ? 'visible' : ''} block border border-border/60 rounded p-3 bg-black/20 hover:border-amber-500/30 hover:bg-amber-500/[0.03] transition-all group`}
                  style={{ transitionDelay: `${300 + i * 80}ms` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${product.dot} shrink-0`} />
                      <span className={`text-[12px] font-medium ${product.color} group-hover:underline`}>
                        {product.name}
                      </span>
                    </div>
                    <span className="text-[9px] border border-border/40 px-1.5 py-0.5 rounded text-muted-foreground/50 shrink-0 ml-2">
                      {product.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{product.desc}</p>
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground/50">
                    <span className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${product.dot} opacity-70`} />
                      {product.lang}
                    </span>
                    <span>{product.stars}</span>
                    <span>{product.size}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
