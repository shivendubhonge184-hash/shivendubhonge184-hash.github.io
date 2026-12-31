import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, MapPin, ShieldCheck } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { ParticleField } from './ParticleField';
import { Terminal } from './Terminal';

export function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 90]);
  const contentOpacity = useTransform(scrollY, [0, 520], [1, 0.3]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Atmospheric subtle lighting + animated grid + particle field */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="tactical-grid tactical-grid-animated absolute inset-0" />
        <div className="absolute -left-24 top-16 h-[420px] w-[420px] rounded-full bg-emerald-500/[0.07] blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-[360px] w-[360px] rounded-full bg-teal-500/[0.05] blur-[110px]" />
      </motion.div>

      <ParticleField />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-emerald-300"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>B.TECH CSE · CYBER SECURITY &amp; FORENSICS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-[#f0f6fc] sm:text-5xl lg:text-6xl"
            >
              SHIVENDU{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                BHONGE
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 font-mono text-sm font-medium tracking-wide text-emerald-300/90 sm:text-base"
            >
              {IDENTITY.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#9aa7b4] sm:text-lg"
            >
              &ldquo;{IDENTITY.tagline}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-4 flex items-center gap-2 font-mono text-xs text-[#6f7e8d]"
            >
              <MapPin className="h-3.5 w-3.5 text-emerald-400/80" />
              <span>
                {IDENTITY.location} · {IDENTITY.education.college}
              </span>
            </motion.div>

            {/* Primary CTAs & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#06110c] shadow-[0_0_28px_rgba(52,211,153,0.22)] transition-all hover:bg-emerald-300"
              >
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0e141a]/80 px-5 py-3 text-sm font-medium text-[#e6edf3] transition-all hover:border-emerald-400/45 hover:bg-emerald-400/[0.06]"
              >
                Let&apos;s Connect
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={IDENTITY.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivendu Bhonge on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0c1116] text-[#9aa7b4] transition-all hover:border-emerald-400/45 hover:text-emerald-300"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={IDENTITY.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivendu Bhonge on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0c1116] text-[#9aa7b4] transition-all hover:border-emerald-400/45 hover:text-emerald-300"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Terminal Column */}
          <div className="lg:col-span-5">
            <Terminal />
          </div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#6b7a88] transition-colors hover:text-emerald-300 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-emerald-400/80" />
        </motion.span>
      </motion.a>
    </section>
  );
}
