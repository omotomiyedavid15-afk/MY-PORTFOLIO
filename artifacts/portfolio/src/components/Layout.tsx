import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Nav } from '@/components/Nav';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <Nav />
        {children}
      </div>
    </div>
  );
}
