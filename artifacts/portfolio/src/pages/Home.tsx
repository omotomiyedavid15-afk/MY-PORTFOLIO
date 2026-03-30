import { useEffect } from 'react';
import { Nav } from '@/components/Nav';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorksSection } from '@/components/sections/WorksSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { useLenis } from '@/hooks/useLenis';

export default function Home() {
  // Initialize smooth scrolling
  useLenis();

  // Initialize intersection observer for reveals
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    const elements = document.querySelectorAll('.section-reveal');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-white">
      <Nav />
      <main>
        <HeroSection />
        <WorksSection />
        <ProductsSection />
        <ContactSection />
      </main>

      <style>{`
        .section-reveal {
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .section-reveal.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .typing-animation::after {
          content: '';
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </div>
  );
}
