import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreviews';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden border border-line-strong bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {project.index} / {project.category} / {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-3xl font-normal tracking-tight text-ink"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-ink-secondary">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-canvas text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              <div className="mb-7 overflow-hidden border border-line bg-canvas-elevated">
                <div className="aspect-[16/9] max-h-72 w-full">
                  <ProjectPreview projectId={project.id} />
                </div>
              </div>

              <div className="mb-7 grid grid-cols-3 gap-3 border-y border-line py-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-display text-lg text-ink sm:text-xl">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-7">
                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                    Architecture Breakdown
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.architecture.map((item) => (
                      <div
                        key={item.label}
                        className="border border-line bg-canvas p-4"
                      >
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink">
                          {item.label}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line bg-canvas px-3 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas px-6 py-4 sm:px-8">
              {project.visibility === 'internal' ? (
                <p className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <Lock className="h-3.5 w-3.5 text-accent-text" strokeWidth={1.75} />
                  Internal / Private repository — source not publicly listed
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 border border-ink bg-ink px-4 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      View Repository
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  ) : null}
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="h-10 border border-line-strong bg-surface px-4 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
