import { useLocation } from 'wouter';
import { CommandPalette } from '@/components/CommandPalette';

const NAV_ITEMS = [
  { path: '/', label: 'Main', comment: '// Current directory' },
  { path: '/works', label: 'Works', comment: '' },
  { path: '/case-studies', label: 'Case Studies', comment: '' },
  { path: '/about', label: 'About', comment: '' },
  { path: '/contact', label: 'Contact', comment: '' },
];

export function Nav() {
  const [location, navigate] = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location === '/';
    return location.startsWith(path);
  };

  return (
    <div className="w-full">
      {/* Navigation links */}
      <nav className="mb-8" data-testid="main-nav">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              data-testid={`nav-${item.path.replace('/', '') || 'home'}`}
              className="flex items-center gap-3 py-2 group w-full text-left"
            >
              <span className={`text-[13px] transition-colors ${active ? 'text-[#e8643a]' : 'text-[#e8643a]/40 group-hover:text-[#e8643a]/70'}`}>
                &gt;
              </span>
              <span className={`text-[15px] transition-colors ${active ? 'text-foreground underline underline-offset-4 decoration-[#e8643a]/50' : 'text-foreground/60 group-hover:text-foreground/90'}`}>
                / {item.label}
              </span>
              {active && item.comment && (
                <span className="text-[12px] text-foreground/30 ml-2">{item.comment}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Command palette */}
      <CommandPalette />
    </div>
  );
}
