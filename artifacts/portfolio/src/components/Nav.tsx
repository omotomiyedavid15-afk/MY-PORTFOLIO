import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'main', label: 'Main' },
  { id: 'works', label: 'Works' },
  { id: 'my_products', label: 'My_Products' },
  { id: 'info_contact', label: 'Info_Contact' },
];

export function Nav() {
  const [activeSection, setActiveSection] = useState('main');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active section detection
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-8 flex justify-between items-center
        ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}
      `}
    >
      <div className="flex items-center gap-3">
        <span className="font-serif italic text-xl tracking-wide">Evgeny Shkuratov</span>
        <span className="font-mono text-[10px] text-muted-foreground border border-white/10 px-1.5 py-0.5 rounded-sm bg-white/5 mt-1">v5.0.1</span>
      </div>

      <div className="hidden md:flex items-center text-xs font-sans tracking-widest uppercase text-muted-foreground">
        {SECTIONS.map((section, idx) => (
          <div key={section.id} className="flex items-center">
            <span className="mx-2 opacity-30">/</span>
            <button
              onClick={() => scrollTo(section.id)}
              data-cursor-hover
              data-testid={`nav-${section.id}`}
              className={`transition-colors duration-300 hover:text-white ${
                activeSection === section.id ? 'text-white' : ''
              }`}
            >
              {section.label}
            </button>
          </div>
        ))}
      </div>
    </nav>
  );
}
