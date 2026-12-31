import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { IDENTITY, PROJECTS } from '../data/portfolio';

interface TerminalLine {
  id: string;
  kind: 'command' | 'output' | 'accent' | 'muted';
  text: string;
}

const INITIAL_BOOT: TerminalLine[] = [
  { id: 'b1', kind: 'command', text: 'whoami' },
  {
    id: 'b2',
    kind: 'accent',
    text: 'Shivendu Bhonge — Software Developer | Cybersecurity Enthusiast',
  },
  { id: 'b3', kind: 'command', text: 'cat profile.json' },
  {
    id: 'b4',
    kind: 'output',
    text: '{\n  "location": "Pune, Maharashtra, India",\n  "degree": "B.Tech CSE (Cyber Security & Forensics)",\n  "university": "MIT-ADT University, Pune",\n  "focus": ["Software Engineering", "Cybersecurity", "Practical Systems"]\n}',
  },
  {
    id: 'b5',
    kind: 'muted',
    text: "Type 'help' or click a command below to inspect modules.",
  },
];

const QUICK_COMMANDS = ['help', 'skills', 'projects', 'education', 'contact', 'clear'] as const;

export function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [bootDone, setBootDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];

    INITIAL_BOOT.forEach((line, idx) => {
      const t = window.setTimeout(() => {
        if (cancelled) return;
        setLines((prev) => [...prev, line]);
        if (idx === INITIAL_BOOT.length - 1) {
          setBootDone(true);
        }
      }, 240 + idx * 320);
      timeouts.push(t);
    });

    return () => {
      cancelled = true;
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const stamp = `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;

    if (cmd === 'clear') {
      setLines([
        {
          id: `clr-${stamp}`,
          kind: 'muted',
          text: "Console cleared. Type 'help' to list available commands.",
        },
      ]);
      return;
    }

    const appended: TerminalLine[] = [{ id: `c-${stamp}`, kind: 'command', text: cmd }];

    switch (cmd) {
      case 'help':
        appended.push({
          id: `o-${stamp}`,
          kind: 'output',
          text: [
            'Available commands:',
            '  whoami      — Identity & focus areas',
            '  skills      — Core languages, backend & security stack',
            '  projects    — Indexed portfolio builds (5)',
            '  education   — Academic specialization',
            '  contact     — Direct links & email',
            '  clear       — Reset terminal view',
          ].join('\n'),
        });
        break;
      case 'whoami':
        appended.push({
          id: `o-${stamp}`,
          kind: 'accent',
          text: `${IDENTITY.name} · ${IDENTITY.role}\n${IDENTITY.location}`,
        });
        break;
      case 'skills':
        appended.push({
          id: `o-${stamp}`,
          kind: 'output',
          text: [
            'Languages : Java, Python, C, C++',
            'Web       : HTML, CSS, JavaScript',
            'Backend   : Spring Boot, JSP, JDBC | DB: MySQL',
            'Security  : Kali Linux, Computer Networks, Cybersecurity, Ethical Hacking',
          ].join('\n'),
        });
        break;
      case 'projects':
        appended.push({
          id: `o-${stamp}`,
          kind: 'output',
          text: PROJECTS.map((p) => `[${p.code}] ${p.name} — ${p.category}`).join('\n'),
        });
        break;
      case 'education':
        appended.push({
          id: `o-${stamp}`,
          kind: 'output',
          text: `${IDENTITY.education.degree}\nSpecialization: ${IDENTITY.education.specialization}\nInstitution: ${IDENTITY.education.college}`,
        });
        break;
      case 'contact':
        appended.push({
          id: `o-${stamp}`,
          kind: 'accent',
          text: `Email    : ${IDENTITY.email}\nGitHub   : ${IDENTITY.links.github}\nLinkedIn : ${IDENTITY.links.linkedin}`,
        });
        break;
      default:
        appended.push({
          id: `o-${stamp}`,
          kind: 'muted',
          text: `Command not found: '${cmd}'. Try 'help', 'skills', 'projects', or 'contact'.`,
        });
        break;
    }

    setLines((prev) => [...prev, ...appended]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#0b0f13]/90 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-md"
    >
      {/* Subtle top emerald glow line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0e1319] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2a3440]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2a3440]" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          <span className="ml-2 font-mono text-[11px] text-[#7c8a97]">
            shivendu@mit-adt: ~/portfolio
          </span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-400/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Interactive
        </span>
      </div>

      {/* Console Body */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="terminal-scanline h-[270px] cursor-text overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:h-[295px] sm:text-[13px]"
      >
        <div className="space-y-2.5">
          {lines.map((line) => {
            if (line.kind === 'command') {
              return (
                <div key={line.id} className="flex items-center gap-2 text-[#e6edf3]">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-[#697886]">~</span>
                  <span>{line.text}</span>
                </div>
              );
            }
            if (line.kind === 'accent') {
              return (
                <pre
                  key={line.id}
                  className="whitespace-pre-wrap pl-5 text-emerald-300/95"
                >
                  {line.text}
                </pre>
              );
            }
            if (line.kind === 'muted') {
              return (
                <pre key={line.id} className="whitespace-pre-wrap pl-5 text-[#6e7d8c]">
                  {line.text}
                </pre>
              );
            }
            return (
              <pre key={line.id} className="whitespace-pre-wrap pl-5 text-[#b3c0cc]">
                {line.text}
              </pre>
            );
          })}
        </div>

        {/* Live prompt */}
        {bootDone && (
          <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
            <span className="text-emerald-400">➜</span>
            <span className="text-[#697886]">~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type a command (e.g. projects)"
              aria-label="Interactive portfolio terminal input"
              className="w-full bg-transparent text-[#e6edf3] placeholder-[#485664] focus:outline-none"
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        )}
      </div>

      {/* Quick command chips */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-white/[0.06] bg-[#0a0e12] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[10.5px] text-[#96a4b2] transition-colors hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
