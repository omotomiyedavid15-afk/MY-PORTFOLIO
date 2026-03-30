import { useState } from 'react';

const SECTIONS = [
  { id: 'main', label: 'README.md', icon: '📄' },
  { id: 'works', label: 'works/', icon: '📁' },
  { id: 'my_products', label: 'products/', icon: '📁' },
  { id: 'info_contact', label: 'contact.md', icon: '📄' },
];

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  expanded: boolean;
}

export function Sidebar({ activeSection, onNavigate, expanded }: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-[2.25rem] bottom-[1.625rem] z-40 flex flex-col border-r border-border bg-sidebar transition-all duration-200 ${
        expanded ? 'w-52' : 'w-0 overflow-hidden border-r-0'
      }`}
      data-testid="sidebar"
    >
      <div className="px-3 py-2 border-b border-border">
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Explorer</span>
      </div>

      <div className="px-2 py-1 border-b border-border">
        <span className="text-[11px] text-muted-foreground px-1">PORTFOLIO</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-1">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => onNavigate(section.id)}
            data-testid={`sidebar-nav-${section.id}`}
            className={`w-full flex items-center gap-2 px-3 py-1 text-[12px] text-left transition-colors hover:bg-white/5 ${
              activeSection === section.id
                ? 'bg-white/8 text-foreground'
                : 'text-muted-foreground'
            }`}
          >
            <span className="text-muted-foreground text-[10px]">
              {section.label.endsWith('/') ? '▶' : ' '}
            </span>
            <span className={`text-[10px] ${section.label.endsWith('/') ? 'text-amber-400/80' : 'text-sky-400/80'}`}>
              {section.label.endsWith('/') ? '⬡' : '◻'}
            </span>
            <span className={activeSection === section.id ? 'text-foreground' : ''}>
              {section.label}
            </span>
          </button>
        ))}

        <div className="mt-2 px-3 py-1">
          <div className="text-[10px] text-muted-foreground/50 mb-1">OUTLINE</div>
          <div className="pl-2 border-l border-border/50 flex flex-col gap-0.5">
            <span className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground cursor-pointer py-0.5">
              # Bio
            </span>
            <span className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground cursor-pointer py-0.5">
              ## Works
            </span>
            <span className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground cursor-pointer py-0.5">
              ## Products
            </span>
            <span className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground cursor-pointer py-0.5">
              ## Contact
            </span>
          </div>
        </div>
      </nav>
    </aside>
  );
}

interface TitleBarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  activeSection: string;
}

export function TitleBar({ sidebarOpen, onToggleSidebar, activeSection }: TitleBarProps) {
  const sectionLabel = SECTIONS.find(s => s.id === activeSection)?.label ?? 'README.md';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-9 bg-[#111] border-b border-border flex items-center select-none">
      {/* macOS traffic lights */}
      <div className="flex items-center gap-1.5 px-3 shrink-0">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 transition-all" />
        <div className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 transition-all" />
        <div className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 transition-all" />
      </div>

      {/* Sidebar toggle */}
      <button
        onClick={onToggleSidebar}
        data-testid="sidebar-toggle"
        className="px-2 py-1 text-muted-foreground hover:text-foreground transition-colors"
        title="Toggle Sidebar"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="2" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1"/>
          <line x1="4" y1="2" x2="4" y2="12" stroke="currentColor" strokeWidth="1"/>
        </svg>
      </button>

      {/* Breadcrumb */}
      <div className="flex-1 flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
        <span className="text-amber-400/70">~</span>
        <span className="text-muted-foreground/50">/</span>
        <span>portfolio</span>
        <span className="text-muted-foreground/50">/</span>
        <span className="text-foreground">{sectionLabel}</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3 px-3 text-[10px] text-muted-foreground/50 shrink-0">
        <span className="hidden sm:inline">⌘K</span>
        <span className="hidden sm:inline text-amber-400/60">v5.0.1</span>
      </div>
    </header>
  );
}
