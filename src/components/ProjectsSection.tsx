import { motion } from 'framer-motion';
import { ArrowUpRight, Lock, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreviews';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  activeSkill: string | null;
  onClearSkill: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection({
  activeSkill,
  onClearSkill,
  onSelectProject,
}: ProjectsSectionProps) {
  const matchedIds = activeSkill
    ? PROJECTS.filter((project) => project.linkedSkills.includes(activeSkill)).map(
        (project) => project.id,
      )
    : PROJECTS.map((project) => project.id);

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-18 sm:px-8 sm:py-24">
      <SectionHeader
        index="01"
        kicker="Selected Work"
        title="Systems designed end to end."
        description="Click any project to inspect its architecture, engineering highlights, and stack details."
      />

      {activeSkill ? (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border border-accent/40 bg-accent-soft px-4 py-3">
          <p className="font-mono text-xs text-ink">
            Filtering projects by{' '}
            <span className="font-medium text-accent-text">{activeSkill}</span>
            <span className="ml-2 text-muted">
              {matchedIds.length} of {PROJECTS.length} matched
            </span>
          </p>
          <button
            type="button"
            onClick={onClearSkill}
            className="inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Clear filter
            <X className="h-3 w-3" strokeWidth={2} />
          </button>
        </div>
      ) : null}

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const isMatched = matchedIds.includes(project.id);
          const isDimmed = activeSkill !== null && !isMatched;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
              className={`group flex flex-col border bg-surface transition-all duration-300 ${
                isDimmed
                  ? 'border-line opacity-40 hover:opacity-80'
                  : activeSkill
                    ? 'border-accent shadow-[0_12px_32px_-20px_rgba(200,75,49,0.45)]'
                    : 'border-line hover:border-line-strong hover:-translate-y-1'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label={`Open details for ${project.title}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-canvas-elevated">
                  <ProjectPreview projectId={project.id} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-muted">
                      {project.index} / {project.year}
                    </span>
                    {project.visibility === 'internal' ? (
                      <span className="inline-flex items-center gap-1 border border-line-strong px-2 py-0.5 text-[10px] text-ink-secondary">
                        <Lock className="h-2.5 w-2.5" strokeWidth={2} />
                        Internal
                      </span>
                    ) : (
                      <span className="text-[10px] text-accent-text">
                        Open Source
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-normal tracking-tight text-ink transition-colors duration-200 group-hover:text-accent-text">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 ? (
                      <span className="px-1 py-0.5 font-mono text-[10px] text-muted">
                        +{project.stack.length - 4}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-ink">
                    <span>Read Case Study</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
