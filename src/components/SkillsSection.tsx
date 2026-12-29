import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getProjectMatchesForSkill, SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface SkillsSectionProps {
  activeSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function SkillsSection({
  activeSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-18 sm:px-8 sm:py-24"
    >
      <SectionHeader
        index="03"
        kicker="Technical Skills"
        title="Tools across the full stack."
        description="Select any highlighted skill linked to a project to filter and jump straight to Selected Work."
      />

      <div className="divide-y divide-line border-t border-b border-line">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_OUT }}
            className="grid gap-4 py-7 md:grid-cols-[240px_1fr] md:items-center md:gap-12"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {category.items.map((skill) => {
                const matchCount = getProjectMatchesForSkill(skill).length;
                const isInteractive = matchCount > 0;
                const isActive = activeSkill === skill;

                if (!isInteractive) {
                  return (
                    <span
                      key={skill}
                      className="border border-line bg-surface/60 px-3.5 py-2 text-sm text-ink-secondary"
                    >
                      {skill}
                    </span>
                  );
                }

                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => onSelectSkill(skill)}
                    aria-pressed={isActive}
                    className={`group inline-flex items-center gap-2 border px-3.5 py-2 text-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-line-strong bg-surface text-ink hover:border-accent hover:text-accent-text'
                    }`}
                    title={`Filter ${matchCount} matching project${matchCount > 1 ? 's' : ''}`}
                  >
                    <span>{skill}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'text-accent-ink/85' : 'text-muted group-hover:text-accent-text'
                      }`}
                    >
                      {matchCount}
                    </span>
                    <ArrowUpRight
                      className={`h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? 'text-accent-ink' : 'text-muted group-hover:text-accent-text'
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
