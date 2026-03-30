import { useState, useEffect } from 'react';

const HINTS = [
  '↑↓ scroll to navigate',
  'esc to interrupt',
  'tab to expand',
  'ctrl+c to copy',
  'shift+? for help',
];

export function StatusBar({ activeSection }: { activeSection: string }) {
  const [hintIdx, setHintIdx] = useState(0);
  const [time, setTime] = useState(() => new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const t = setInterval(() => {
      setHintIdx(i => (i + 1) % HINTS.length);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }));
    }, 10000);
    return () => clearInterval(t);
  }, []);

  const sectionPath: Record<string, string> = {
    main: '~/portfolio/README.md',
    works: '~/portfolio/works/',
    my_products: '~/portfolio/products/',
    info_contact: '~/portfolio/contact.md',
  };

  return (
    <footer
      data-testid="status-bar"
      className="fixed bottom-0 left-0 right-0 z-50 h-[1.625rem] bg-amber-500/90 flex items-center justify-between px-3 text-[11px] text-black font-mono select-none"
    >
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 font-semibold">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
          </svg>
          claude
        </span>
        <span className="opacity-70">◉ ready</span>
        <span className="hidden sm:inline opacity-60">{sectionPath[activeSection] ?? '~/portfolio'}</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="opacity-60 hidden md:inline transition-all duration-300">{HINTS[hintIdx]}</span>
        <span className="opacity-70">auto</span>
        <span className="opacity-60">{time}</span>
      </div>
    </footer>
  );
}
