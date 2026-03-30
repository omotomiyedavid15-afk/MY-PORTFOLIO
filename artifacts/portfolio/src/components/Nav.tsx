import { useState } from 'react';
import { useLocation } from 'wouter';

const NAV_ITEMS = [
  { path: '/', label: 'Main', comment: '// Current directory' },
  { path: '/works', label: 'Works', comment: '' },
  { path: '/about', label: 'About', comment: '' },
  { path: '/contact', label: 'Contact', comment: '' },
];

const COMMANDS = [
  { slash: '/works', desc: 'View projects', shortcut: '↑ 1', path: '/works' },
  { slash: '/about', desc: 'Background info', shortcut: '↑ 2', path: '/about' },
  { slash: '/contact', desc: 'Get in touch', shortcut: '↑ 3', path: '/contact' },
  { slash: '/resume', desc: 'Download PDF', shortcut: '⌘ R', path: null },
];

export function Nav() {
  const [location, navigate] = useLocation();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdValue, setCmdValue] = useState('');

  const handleCmdKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { setCmdOpen(false); setCmdValue(''); }
    if (e.key === 'Enter' && cmdValue) {
      const match = COMMANDS.find(c =>
        c.slash.startsWith(cmdValue.startsWith('/') ? cmdValue : '/' + cmdValue) && c.path
      );
      if (match?.path) { navigate(match.path); setCmdOpen(false); setCmdValue(''); }
    }
  };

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
      <div className="border border-border/60 rounded-sm bg-[#111] overflow-hidden mb-2">
        <button
          className="w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-white/[0.03] transition-colors group"
          onClick={() => setCmdOpen(v => !v)}
          data-testid="cmd-palette-toggle"
        >
          <span className="text-[#e8643a]/60 text-[13px] shrink-0">/</span>
          {cmdOpen ? (
            <input
              autoFocus
              value={cmdValue}
              onChange={e => setCmdValue(e.target.value)}
              onKeyDown={handleCmdKey}
              placeholder="Type a command or search..."
              onClick={e => e.stopPropagation()}
              className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground/50 outline-none font-mono"
            />
          ) : (
            <span className="flex-1 text-[13px] text-muted-foreground/50">Type a command or search...</span>
          )}
          <div className="flex items-center gap-1 shrink-0">
            <kbd className="text-[10px] border border-border/50 px-1.5 py-0.5 rounded-sm text-muted-foreground/50 bg-white/5">⌘</kbd>
            <kbd className="text-[10px] border border-border/50 px-1.5 py-0.5 rounded-sm text-muted-foreground/50 bg-white/5">K</kbd>
          </div>
        </button>

        {/* Command list */}
        <div className="border-t border-border/40">
          {COMMANDS.filter(c =>
            !cmdValue || c.slash.includes(cmdValue) || c.desc.toLowerCase().includes(cmdValue.toLowerCase())
          ).map((cmd) => (
            <button
              key={cmd.slash}
              onClick={() => {
                if (cmd.path) { navigate(cmd.path); setCmdOpen(false); setCmdValue(''); }
              }}
              data-testid={`cmd-${cmd.slash.replace('/', '')}`}
              className="cmd-item w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="cmd-slash text-[#e8643a]/70 text-[13px] font-medium transition-colors">{cmd.slash}</span>
                <span className="text-[12px] text-muted-foreground/60">{cmd.desc}</span>
              </div>
              <kbd className="text-[10px] text-muted-foreground/40 border border-border/30 px-1.5 py-0.5 rounded-sm">
                {cmd.shortcut}
              </kbd>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
