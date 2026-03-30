import { useEffect, useRef, useState } from 'react';

const PRODUCTS = [
  {
    key: 'skr',
    name: 'skr.design',
    type: 'Platform',
    desc: 'A design system for modern products.',
    tag: 'TypeScript',
    href: 'https://skr.design',
    stars: 247,
    status: 'PUBLIC',
    statusColor: 'text-green-500',
  },
  {
    key: 'pro',
    name: 'Shkuratov Pro',
    type: 'Membership',
    desc: 'A membership for serious designers.',
    tag: 'Design',
    href: '#',
    stars: 183,
    status: 'PRIVATE',
    statusColor: 'text-yellow-500',
  },
  {
    key: 'course',
    name: 'Design Thinking 10.5',
    type: 'Course',
    desc: '10.5 principles for building great things.',
    tag: 'Notion',
    href: '#',
    stars: 512,
    status: 'PUBLIC',
    statusColor: 'text-green-500',
  },
  {
    key: 'video',
    name: '4 Deadly Stages',
    type: 'Content',
    desc: 'Every founder must survive these stages.',
    tag: 'YouTube',
    href: 'https://youtu.be/ijcQL4Dd0QY',
    stars: 891,
    status: 'PUBLIC',
    statusColor: 'text-green-500',
  },
];

export function ProductsSection({ autoVisible = false }: { autoVisible?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
    <section id="my_products" ref={sectionRef} className="mt-6" data-testid="section-products">
      {/* Section header */}
      <div className={`fade-up ${visible ? 'visible' : ''} flex items-center gap-2 mb-4`}>
        <span className="text-[#e8643a]/70">&gt;</span>
        <span className="text-[14px] text-foreground/60">/ Products</span>
        <span className="text-[12px] text-muted-foreground/40">// What I build when no one's watching</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PRODUCTS.map((product, i) => (
          <a
            key={product.key}
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`product-card-${i}`}
            className={`fade-up ${visible ? 'visible' : ''} block border border-border/50 rounded-sm bg-[#0d0d0d] p-4 hover:border-[#e8643a]/50 hover:bg-[#e8643a]/[0.03] transition-all group`}
            style={{ transitionDelay: `${100 + i * 70}ms` }}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[#e8643a]/50 text-[11px] group-hover:text-[#e8643a] transition-colors">&gt;</span>
                <span className="text-[13px] font-medium text-foreground/85 group-hover:text-[#e8643a] transition-colors">
                  {product.name}
                </span>
              </div>
              <span className={`text-[9px] font-bold ${product.statusColor} shrink-0`}>
                [{product.status}]
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground/60 mb-3 leading-relaxed">{product.desc}</p>
            <div className="flex items-center justify-between text-[10px] text-muted-foreground/40">
              <span className="border border-border/40 px-1.5 py-0.5 rounded-sm">{product.type}</span>
              <div className="flex items-center gap-3">
                <span>{product.tag}</span>
                <span>★ {product.stars}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
