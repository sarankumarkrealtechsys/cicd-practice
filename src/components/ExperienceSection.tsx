import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-line bg-canvas-elevated/45 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
        <SectionHeader
          index="02"
          kicker="Experience"
          title="Shipping software across real teams."
          description="From full-stack client modules to internal platforms modeled from database schema up."
        />

        <div className="divide-y divide-line border-b border-line">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
              className="grid gap-6 py-10 md:grid-cols-[240px_1fr] md:gap-12 md:py-12"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                  {item.period}
                </p>
                <p className="mt-2 inline-block border border-line bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {item.type}
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-base font-medium text-ink-secondary">
                  {item.company}
                </p>

                <ul className="mt-5 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
