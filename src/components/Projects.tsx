import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Lock, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
              03 // Selected Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0f6fc] sm:text-4xl">
              Practical builds &amp; explorations.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#8b98a5]">
            Click any project card to open its dedicated detail view with verified scope, focus
            areas, and technical details.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1014] transition-all duration-300 hover:border-emerald-400/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              {/* Bespoke Project Visual */}
              <div className="border-b border-white/[0.06]">
                <ProjectVisual id={project.id} />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#6d7c8a]">
                  <span className="text-emerald-400/85">{project.code}</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-[#f0f6fc] transition-colors group-hover:text-emerald-300">
                  {project.name}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#8d9ba8]">
                  {project.summary}
                </p>

                {/* Verified Tech Stack (only rendered when genuinely specified) */}
                {project.techStack && project.techStack.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#11171d] px-2.5 py-1 font-mono text-[11px] text-[#b8c4cf]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-[#7c8a97]">
                      Domain-focused build
                    </span>
                  </div>
                )}

                {/* Card Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                  >
                    Inspect Details
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                      className="text-[#7c8a97] transition-colors hover:text-emerald-300"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  ) : (
                    <span
                      title={project.statusNote}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[#5c6a77]"
                    >
                      <Lock className="h-3 w-3" />
                      Private / Local
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expandable Dedicated Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-400/25 bg-[#0b0f13] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
            >
              {/* Modal Header Bar + Visual */}
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0e1319] px-5 py-3.5">
                <span className="font-mono text-xs text-emerald-400">
                  {activeProject.code} // {activeProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#07090b] text-[#e6edf3] transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="border-b border-white/[0.07]">
                <ProjectVisual id={activeProject.id} />
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#8d9ba8]">
                    {activeProject.statusNote}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-[#f0f6fc] sm:text-3xl"
                >
                  {activeProject.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#a2afbc] sm:text-base">
                  {activeProject.description}
                </p>

                {/* Key Highlights */}
                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400/90">
                    Key Focus Areas
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#c5d0da]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Section */}
                {activeProject.techStack && activeProject.techStack.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400/90">
                      Technologies Used
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1 font-mono text-xs text-emerald-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Modal Links / Honest Status */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#06110c] transition-colors hover:bg-emerald-300"
                      >
                        <Github className="h-4 w-4" />
                        View Repository
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#e6edf3] transition-colors hover:border-emerald-400/45"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                    {!activeProject.githubUrl && !activeProject.liveUrl && (
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-[#7c8a97]">
                        <Lock className="h-3.5 w-3.5 text-emerald-400/70" />
                        Source code &amp; walkthrough available upon request
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="rounded-lg border border-white/10 px-4 py-2 font-mono text-xs text-[#9aa7b4] transition-colors hover:border-white/25 hover:text-[#f0f6fc]"
                  >
                    Close [ESC]
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
