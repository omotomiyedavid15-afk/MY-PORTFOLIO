import { useEffect, useState } from 'react';
import { TitleBar, Sidebar } from '@/components/Nav';
import { StatusBar } from '@/components/StatusBar';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorksSection } from '@/components/sections/WorksSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { ContactSection } from '@/components/sections/ContactSection';

const SECTION_IDS = ['main', 'works', 'my_products', 'info_contact'];

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('main');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 36;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      <TitleBar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(v => !v)}
        activeSection={activeSection}
      />

      <Sidebar
        activeSection={activeSection}
        onNavigate={(id) => { navigateTo(id); }}
        expanded={sidebarOpen}
      />

      <main
        className="transition-all duration-200 pt-9 pb-[1.625rem]"
        style={{ marginLeft: sidebarOpen ? '13rem' : '0' }}
      >
        {/* Tab bar */}
        <div className="border-b border-border bg-[#0f0f0f] flex items-center text-[11px] overflow-x-auto">
          {[
            { id: 'main', label: 'README.md' },
            { id: 'works', label: 'works/index.md' },
            { id: 'my_products', label: 'products/index.md' },
            { id: 'info_contact', label: 'contact.md' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.id)}
              data-testid={`tab-${tab.id}`}
              className={`flex items-center gap-2 px-4 py-2 border-r border-border shrink-0 transition-colors ${
                activeSection === tab.id
                  ? 'bg-background text-foreground border-t border-t-amber-500'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              <span className={`text-[9px] ${tab.label.endsWith('.md') ? 'text-sky-400/70' : 'text-amber-400/70'}`}>
                {tab.label.endsWith('.md') ? '◻' : '⬡'}
              </span>
              {tab.label}
              {activeSection === tab.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500/60 ml-1" />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-4xl">
          <HeroSection />
          <WorksSection />
          <ProductsSection />
          <ContactSection />
        </div>

        {/* Bottom input area - like Claude's prompt box */}
        <div className="sticky bottom-[1.625rem] border-t border-border bg-background/95 backdrop-blur-sm px-4 py-2 flex items-center gap-2 text-[11px] text-muted-foreground/50">
          <span className="text-amber-400/40">❯</span>
          <span>scroll to explore · click sidebar items to jump · ↵ to open links</span>
        </div>
      </main>

      <StatusBar activeSection={activeSection} />
    </div>
  );
}
