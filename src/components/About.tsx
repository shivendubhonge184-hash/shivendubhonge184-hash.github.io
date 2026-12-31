import { motion } from 'framer-motion';
import { Code2, Compass, Cpu, Shield } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

const PILLARS = [
  {
    icon: Code2,
    title: 'Software Development',
    description:
      'Designing clean, reliable applications across Java, Python, web technologies, and relational databases.',
  },
  {
    icon: Shield,
    title: 'Cyber Security & Forensics',
    description:
      'Studying defensive security, computer networks, ethical hacking concepts, and digital forensics methodologies.',
  },
  {
    icon: Cpu,
    title: 'Learning by Building',
    description:
      'Turning theory into working prototypes — from ML phishing detectors and voice assistants to full web platforms.',
  },
  {
    icon: Compass,
    title: 'Continuous Improvement',
    description:
      'Iterating on problem-solving skills, reading documentation deeply, and refining engineering craft with every build.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
            01 // About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0f6fc] sm:text-4xl">
            Engineering with a security-first mindset.
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-base leading-relaxed text-[#9aa7b4] lg:col-span-6"
          >
            <p className="text-lg text-[#d7e0e8]">
              I&apos;m <strong className="font-semibold text-[#f0f6fc]">{IDENTITY.name}</strong>, a{' '}
              {IDENTITY.education.degree} student specializing in{' '}
              <span className="text-emerald-300">{IDENTITY.education.specialization}</span> at{' '}
              {IDENTITY.education.college}.
            </p>
            <p>
              My approach to technology is rooted in curiosity and hands-on experimentation. Whether
              I&apos;m building backend services in Java, training a Decision Tree classifier to
              detect phishing URLs, or wiring together a Python voice assistant, I believe the best
              way to understand systems is to build them from the ground up.
            </p>
            <p>
              Studying cybersecurity alongside core software engineering shapes how I think about
              code — not just asking whether an application works, but how data flows across
              networks, where vulnerabilities hide, and how systems can be designed more cleanly and
              resiliently.
            </p>

            {/* Quick Verified Metadata Strip */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.07] bg-[#0c1014] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#647382]">
                  University
                </p>
                <p className="mt-1 text-sm font-medium text-[#e6edf3]">MIT-ADT Pune</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#0c1014] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#647382]">
                  Specialization
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-300">Cyber Security</p>
              </div>
              <div className="col-span-2 rounded-xl border border-white/[0.07] bg-[#0c1014] p-3.5 sm:col-span-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#647382]">
                  Base
                </p>
                <p className="mt-1 text-sm font-medium text-[#e6edf3]">Pune, India</p>
              </div>
            </div>
          </motion.div>

          {/* Focus Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-white/[0.07] bg-[#0c1014]/90 p-5 transition-all duration-300 hover:border-emerald-400/30 hover:bg-[#0f151b]"
                >
                  <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400 transition-colors group-hover:bg-emerald-400/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#f0f6fc]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8b98a5]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
