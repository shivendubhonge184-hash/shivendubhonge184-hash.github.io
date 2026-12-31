import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code,
  Database,
  Globe,
  Server,
  ShieldAlert,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory } from '../data/portfolio';

const CATEGORY_ICONS: Record<SkillCategory, LucideIcon> = {
  Programming: Code,
  Web: Globe,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
  Domains: ShieldAlert,
};

export function Skills() {
  const [selected, setSelected] = useState<SkillCategory | 'All'>('All');

  const filtered =
    selected === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section
      id="skills"
      className="relative border-y border-white/[0.05] bg-[#090d11]/70 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
              02 // Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0f6fc] sm:text-4xl">
              Tools, languages &amp; security domains.
            </h2>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {(['All', ...SKILL_CATEGORIES] as const).map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? 'border border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                      : 'border border-white/[0.07] bg-[#0c1116] text-[#8b98a5] hover:border-white/15 hover:text-[#e6edf3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Interactive Skill Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const Icon = CATEGORY_ICONS[skill.category];
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28 }}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0c1014] p-4 transition-colors hover:border-emerald-400/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#11171d] text-emerald-400/85 transition-colors group-hover:border-emerald-400/30 group-hover:bg-emerald-400/10">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#f0f6fc]">
                          {skill.name}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/75">
                          {skill.category}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#8492a0]">{skill.note}</p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
