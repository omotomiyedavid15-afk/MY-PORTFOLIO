import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

const LINKS = [
  { index: '01', label: 'LINKEDIN', title: 'Professional Profile', href: 'https://linkedin.com/in/evgeny-shkuratov-b34a99174/' },
  { index: '02', label: 'YOUTUBE', title: 'Design Videos', href: 'https://youtu.be/ijcQL4Dd0QY' },
  { index: '03', label: 'CALENDLY', title: 'Book a Call', href: 'https://cal.com/shkuratov-design/45min' },
];

const NAV_ITEMS = [
  { path: '/', label: 'Main', desc: '«Return to Index»' },
  { path: '/works', label: 'Works', desc: '«View Case Studies»' },
  { path: '/about', label: 'About', desc: '«Background Info»' },
];

export default function Contact() {
  const [, navigate] = useLocation();
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const [initDone, setInitDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setInitDone(true), 900);
    return () => clearTimeout(t);
  }, [visible]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSubmitted(true);
  };

  const handleNavCmd = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && cmdInput.trim()) {
      const match = NAV_ITEMS.find(n =>
        n.label.toLowerCase().startsWith(cmdInput.replace('/', '').toLowerCase()) ||
        n.path === (cmdInput.startsWith('/') ? cmdInput : '/' + cmdInput)
      );
      if (match) navigate(match.path);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      <div className="max-w-3xl mx-auto px-6 py-8">

        {/* Top bar */}
        <div className={`fade-up ${visible ? 'visible' : ''} flex items-center justify-between mb-10`}>
          <button
            onClick={() => navigate('/')}
            className="text-[13px] text-muted-foreground/60 hover:text-[#e8643a] transition-colors flex items-center gap-1"
          >
            <span>&lt;</span> Back to home
          </button>
          <span className="text-[11px] border border-border/50 px-2 py-1 rounded-sm text-muted-foreground/40">v5.0.1</span>
        </div>

        {/* ── CONTACT.SH header panel ────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-8`} style={{ transitionDelay: '100ms' }}>
          <div className="terminal-window rounded-sm bg-[#101010] overflow-hidden">
            {/* Section label */}
            <div className="flex items-center gap-3 px-6 pt-5 pb-4">
              <div className="w-4 border-t border-[#e8643a]" />
              <span className="text-[11px] font-bold text-[#e8643a] tracking-widest shrink-0">CONTACT.SH</span>
              <div className="flex-1 border-t border-[#e8643a]/20" />
            </div>

            <div className="px-6 pb-6">
              {/* Headline */}
              <p className="text-[1.4rem] md:text-[1.6rem] font-bold leading-[1.3] text-[#e8643a] mb-5"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
                Ready to start a project? Run the contact script below to get in touch. I usually respond within 24 hours.
              </p>

              <div className="border-t border-border/30 pt-4 text-[12px] text-foreground/55 leading-relaxed font-mono flex items-start gap-2">
                <span className="text-[#e8643a]/70 mt-0.5 shrink-0">*</span>
                <span>
                  <span className="text-foreground/70">Direct Access:</span> You can also reach me directly at{' '}
                  <a href="mailto:shkuratovdesigner@gmail.com" className="text-[#e8643a] hover:underline">
                    shkuratovdesigner@gmail.com
                  </a>
                  {' '}if you prefer standard mail protocols.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Contact form terminal ───────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-8`} style={{ transitionDelay: '200ms' }}>
          <div className="border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center border-b border-border/40 px-4 py-2 bg-[#111]">
              <div className="flex items-center gap-1.5 mr-auto">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-muted-foreground/40 mx-auto">contact — init_message.sh</span>
              <div className="ml-auto w-16" />
            </div>

            <div className="p-5">
              {/* Init prompt */}
              <div className="text-[12px] mb-5 space-y-1">
                <div>
                  <span className="text-green-400">visitor@portfolio</span>
                  <span className="text-muted-foreground/50">:~$ </span>
                  <span className="text-foreground/80">./start_conversation.sh</span>
                </div>
                <div className={`text-foreground/50 transition-opacity duration-500 ${initDone ? 'opacity-100' : 'opacity-0'}`}>
                  Initializing secure communication channel... done.
                </div>
              </div>

              {submitted ? (
                <div className="py-6 space-y-2 text-[12px]">
                  <div className="text-green-400">[SUCCESS] Message transmitted successfully.</div>
                  <div className="text-foreground/50">Expect a response within 24 hours.</div>
                  <div className="text-muted-foreground/40 mt-4 flex items-center gap-1">
                    <span className="text-[#e8643a]">&gt;</span>
                    <span className="cursor-blink text-[#e8643a]">_</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-[12px] text-[#e8643a]/80 mb-1.5">/enter_full_name:</label>
                    <div className="flex items-center border border-border/50 rounded-sm bg-[#111] focus-within:border-[#e8643a]/50 transition-colors">
                      <span className="pl-3 text-[#e8643a]/60 text-[12px] shrink-0">&gt;</span>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="John Doe"
                        required
                        className="flex-1 bg-transparent px-3 py-2.5 text-[12px] text-foreground placeholder:text-muted-foreground/30 outline-none"
                      />
                      <span className="pr-3 text-[#e8643a]/60 text-[13px]">▌</span>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[12px] text-[#e8643a]/80 mb-1.5">/verify_email_protocol:</label>
                    <div className="flex items-center border border-border/50 rounded-sm bg-[#111] focus-within:border-[#e8643a]/50 transition-colors">
                      <span className="pl-3 text-[#e8643a]/60 text-[12px] shrink-0">&gt;</span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="john@example.com"
                        required
                        className="flex-1 bg-transparent px-3 py-2.5 text-[12px] text-foreground placeholder:text-muted-foreground/30 outline-none"
                      />
                      <span className="pr-3 text-[#e8643a]/60 text-[13px]">▌</span>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[12px] text-[#e8643a]/80 mb-1.5">/write_payload_data:</label>
                    <div className="flex items-start border border-border/50 rounded-sm bg-[#111] focus-within:border-[#e8643a]/50 transition-colors">
                      <span className="pl-3 pt-3 text-[#e8643a]/60 text-[12px] shrink-0">&gt;</span>
                      <textarea
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Tell me about your project or inquiry..."
                        required
                        rows={5}
                        className="flex-1 bg-transparent px-3 py-2.5 text-[12px] text-foreground placeholder:text-muted-foreground/30 outline-none resize-y min-h-[120px]"
                      />
                      <span className="pr-3 pt-3 text-[#e8643a]/60 text-[13px]">▌</span>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="border border-[#e8643a] text-[#e8643a] px-5 py-2.5 text-[11px] font-bold tracking-widest hover:bg-[#e8643a]/10 transition-colors rounded-sm flex items-center gap-2"
                    >
                      EXECUTE --SEND-MESSAGE →
                    </button>
                    <p className="mt-3 text-[10px] text-muted-foreground/35 leading-relaxed">
                      [SYSTEM]: By clicking execute, you agree to send this data via encrypted SMTP to the administrator.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ── Link cards ──────────────────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8`} style={{ transitionDelay: '350ms' }}>
          {LINKS.map((link) => (
            <a
              key={link.index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-border/50 rounded-sm bg-[#0d0d0d] px-4 py-4 hover:border-[#e8643a]/50 hover:bg-[#e8643a]/[0.03] transition-all group"
            >
              <div className="text-[10px] text-muted-foreground/40 mb-1 tracking-wider">{link.index}/{link.label}</div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-foreground/80 group-hover:text-foreground transition-colors">
                  {link.title}
                </span>
                <span className="text-muted-foreground/40 group-hover:text-[#e8643a] transition-colors">→</span>
              </div>
            </a>
          ))}
        </div>

        {/* ── Bottom nav terminal ─────────────────── */}
        <div className={`fade-up ${visible ? 'visible' : ''} mb-10`} style={{ transitionDelay: '500ms' }}>
          <div className="border border-border/60 rounded-sm bg-[#0d0d0d] overflow-hidden">
            <div className="flex items-center border-b border-border/40 px-4 py-2 bg-[#111]">
              <div className="flex items-center gap-1.5 mr-auto">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-muted-foreground/40 mx-auto">terminal — bash</span>
              <div className="ml-auto w-16" />
            </div>

            <div className="p-5 text-[12px]">
              <div className="mb-4">
                <span className="text-green-400">visitor@portfolio</span>
                <span className="text-muted-foreground/50"> ~ $ </span>
                <span className="text-foreground/70">cd ../</span>
              </div>

              <div className="space-y-2 mb-4">
                {NAV_ITEMS.map(item => (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className="flex items-center gap-4 w-full text-left hover:text-[#e8643a] transition-colors group"
                  >
                    <span className="text-foreground/50 group-hover:text-[#e8643a] transition-colors">/ {item.label}</span>
                    <span className="text-muted-foreground/30">→</span>
                    <span className="text-muted-foreground/40 group-hover:text-muted-foreground/60 transition-colors">{item.desc}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 text-[12px]">
                <span className="text-[#e8643a]">&gt;</span>
                <span className="text-foreground/60 ml-1">/</span>
                <input
                  type="text"
                  value={cmdInput}
                  onChange={e => setCmdInput(e.target.value)}
                  onKeyDown={handleNavCmd}
                  className="flex-1 bg-transparent text-[12px] text-foreground outline-none pl-1 placeholder:text-muted-foreground/30"
                  placeholder=""
                />
                <span className="cursor-blink text-[#e8643a]">_</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
