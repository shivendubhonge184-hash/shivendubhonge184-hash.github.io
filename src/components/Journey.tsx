import { motion } from 'framer-motion';
import { GraduationCap, Layers } from 'lucide-react';
import { JOURNEY_ITEMS } from '../data/portfolio';

export function Journey() {
  return (
    <section
      id="journey"
      className="relative border-y border-white/[0.05] bg-[#090d11]/70 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
            04 // Journey &amp; Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0f6fc] sm:text-4xl">
            Academic foundation &amp; engineering progression.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-emerald-400/50 via-emerald-400/20 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {JOURNEY_ITEMS.map((item, idx) => {
              const isEducation = item.type === 'education';
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Timeline node */}
                  <div
                    className={`absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${
                      isEducation
                        ? 'border-emerald-400/45 bg-emerald-400/15 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.18)]'
                        : 'border-white/10 bg-[#0d1217] text-emerald-400/80'
                    }`}
                  >
                    {isEducation ? (
                      <GraduationCap className="h-5 w-5" />
                    ) : (
                      <Layers className="h-4 w-4" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                      isEducation
                        ? 'border-emerald-400/25 bg-gradient-to-br from-[#0d1614]/90 to-[#0c1014]'
                        : 'border-white/[0.07] bg-[#0c1014] hover:border-emerald-400/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                        {item.phase}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#f0f6fc] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#7e8e9c]">{item.subtitle}</p>

                    <p className="mt-3 text-sm leading-relaxed text-[#9aa7b4]">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-[#11171d] px-2.5 py-1 font-mono text-[11px] text-[#b0bdc9]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
