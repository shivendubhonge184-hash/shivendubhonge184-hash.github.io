import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#06080a] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <div className="flex items-center gap-2 font-mono text-xs text-[#d6e0e8]">
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            <span>{IDENTITY.name}</span>
          </div>
          <p className="font-mono text-[11px] text-[#5e6d7b]">
            Software Developer &amp; Cybersecurity Enthusiast · Pune, India
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={IDENTITY.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0c1014] text-[#8b98a5] transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={IDENTITY.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0c1014] text-[#8b98a5] transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${IDENTITY.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0c1014] text-[#8b98a5] transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0c1014] px-3 font-mono text-[11px] text-[#8b98a5] transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
