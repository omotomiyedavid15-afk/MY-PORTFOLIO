import { useState } from 'react';
import { useLocation } from 'wouter';

const COMMANDS = [
  { slash: '/works', desc: 'View projects', shortcut: '↑ 1', path: '/works' },
  { slash: '/case-studies', desc: 'Case studies', shortcut: '↑ 2', path: '/case-studies' },
  { slash: '/about', desc: 'Background info', shortcut: '↑ 3', path: '/about' },
  { slash: '/contact', desc: 'Get in touch', shortcut: '↑ 4', path: '/contact' },
  { slash: '/resume', desc: 'Download PDF', shortcut: '⌘ R', path: null },
];

export function CommandPalette() {
  const [, navigate] = useLocation();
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

  const filtered = COMMANDS.filter(c =>
    !cmdValue || c.slash.includes(cmdValue) || c.desc.toLowerCase().includes(cmdValue.toLowerCase())
  );

  return (
    <div className="border border-border/60 rounded-sm bg-[#111] overflow-hidden">
      <button
        className="w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-white/[0.03] transition-colors"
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

      <div className="border-t border-border/40">
        {filtered.map((cmd) => (
          <button
            key={cmd.slash}
            onClick={() => {
              if (cmd.slash === '/resume') {
                window.open('https://drive.google.com/file/d/1Ky6PVqmni4p50LtTJtEv-IQ2k5j4yzCy/view?usp=drive_link', '_blank');
                setCmdOpen(false); setCmdValue('');
              } else if (cmd.path) { navigate(cmd.path); setCmdOpen(false); setCmdValue(''); }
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
  );
}
