import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="work" className="border-b border-hairline py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              02 // Selected Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
              Featured projects & case studies.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#9CA3AF]">
            Click any card to inspect the problem, engineering approach, and technical stack.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surfaceHover/85 focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {/* Visual Preview Banner */}
              <div
                className="relative mb-6 flex h-44 items-end justify-between overflow-hidden rounded-xl border border-hairline/80 p-5"
                style={{
                  background: `linear-gradient(135deg, ${project.accentFrom}22 0%, ${project.accentTo}14 60%, #0A0C10 100%)`,
                }}
              >
                <span
                  className="pointer-events-none absolute right-4 top-2 font-display text-6xl font-extrabold text-[#F3F4F6]/[0.07]"
                  aria-hidden="true"
                >
                  {project.index}
                </span>

                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-[#F3F4F6]/15 bg-[#0A0C10]/70 px-3 py-1 font-mono text-[11px] text-[#E5E7EB] backdrop-blur-sm">
                    {project.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      project.status === 'Featured'
                        ? 'bg-accent/15 text-accent'
                        : 'bg-[#F3F4F6]/10 text-[#9CA3AF]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <span className="rounded-full border border-[#F3F4F6]/15 bg-[#0A0C10]/75 p-2 text-[#F3F4F6] transition-transform duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Card Body */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#F3F4F6] transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-[#9CA3AF]">{project.year}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">{project.summary}</p>
              </div>

              {/* Tech Badges */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline/70 pt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-hairline bg-[#0A0C10] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-hairline bg-[#10141C] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 rounded-full border border-hairline bg-surface p-2 text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                </span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-3 pr-8 font-display text-2xl font-bold text-[#F3F4F6] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                {selectedProject.summary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-hairline bg-[#0A0C10] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-hairline bg-[#0A0C10] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Approach
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {selectedProject.approach}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                  Key Deliverables
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-hairline bg-[#0A0C10] px-3 py-1 font-mono text-xs text-[#D1D5DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(selectedProject.repoUrl || selectedProject.liveUrl) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-4 py-2 text-xs font-semibold text-[#0A0C10] hover:bg-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-[#F3F4F6] hover:border-accent"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
