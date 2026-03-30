export function ProductsSection() {
  return (
    <section id="my_products" className="py-32 px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 section-reveal opacity-0 translate-y-10">
          <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-muted-foreground mb-4">/ My_Products</h2>
          <p className="text-xl md:text-3xl font-serif italic text-white/80">What I Build When No One's Watching</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 - Large */}
          <div className="lg:col-span-2 group relative overflow-hidden bg-background border border-white/10 p-10 min-h-[400px] flex flex-col justify-end section-reveal opacity-0 translate-y-10 cursor-none hover:border-white/20 transition-colors" data-cursor-hover data-testid="product-card-1">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-700" />
            
            <div className="relative z-20">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono border border-white/20 px-2 py-1 rounded-sm text-white/60">Platform</span>
              </div>
              <h3 className="text-4xl font-serif text-white mb-4">skr.design</h3>
              <p className="text-muted-foreground text-lg max-w-md">A design system for modern products. Everything you need to build faster and better.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative overflow-hidden bg-background border border-white/10 p-8 min-h-[400px] flex flex-col justify-end section-reveal opacity-0 translate-y-10 cursor-none hover:border-white/20 transition-colors" style={{ transitionDelay: '100ms' }} data-cursor-hover data-testid="product-card-2">
            <div className="relative z-20">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono border border-white/20 px-2 py-1 rounded-sm text-white/60">Membership</span>
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">Shkuratov Pro</h3>
              <p className="text-muted-foreground">A membership for serious designers who want to level up their craft.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative overflow-hidden bg-background border border-white/10 p-8 min-h-[300px] flex flex-col justify-end section-reveal opacity-0 translate-y-10 cursor-none hover:border-white/20 transition-colors" data-cursor-hover data-testid="product-card-3">
            <div className="relative z-20">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono border border-white/20 px-2 py-1 rounded-sm text-white/60">Course</span>
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">Design Thinking 10.5</h3>
              <p className="text-muted-foreground text-sm">10.5 principles for building great things from scratch.</p>
            </div>
          </div>

          {/* Card 4 - Wide */}
          <div className="md:col-span-2 group relative overflow-hidden bg-background border border-white/10 p-8 min-h-[300px] flex flex-col justify-end section-reveal opacity-0 translate-y-10 cursor-none hover:border-white/20 transition-colors" style={{ transitionDelay: '100ms' }} data-cursor-hover data-testid="product-card-4">
            <div className="relative z-20">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono border border-white/20 px-2 py-1 rounded-sm text-white/60">Content</span>
              </div>
              <h3 className="text-2xl font-serif text-white mb-3">4 Deadly Stages Every Founder Must Survive</h3>
              <p className="text-muted-foreground text-sm max-w-md">My latest deep-dive on YouTube exploring product lifecycle failures and how to avoid them.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
