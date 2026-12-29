import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-line bg-canvas-elevated/45 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
        <SectionHeader
          index="04"
          kicker="Education & Credentials"
          title="Foundations in computer science and systems."
        />

        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col justify-between border border-line bg-surface p-7 sm:p-9"
          >
            <div>
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-canvas text-accent-text">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {EDUCATION.period}
                </span>
              </div>

              <h3 className="font-display text-2xl font-normal leading-snug tracking-tight text-ink sm:text-3xl">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-base text-ink-secondary">
                {EDUCATION.institution}
              </p>
            </div>

            <div className="mt-8 flex items-baseline justify-between border-t border-line pt-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Cumulative GPA
              </span>
              <span className="font-display text-3xl text-ink">
                {EDUCATION.cgpa}
              </span>
            </div>
          </motion.article>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="flex flex-col border border-line bg-surface p-7 sm:p-9"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-canvas text-accent-text">
                <Award className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                Certifications
              </h3>
            </div>

            <ul className="divide-y divide-line">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="py-5 first:pt-0 last:pb-0">
                  <p className="font-display text-xl font-normal text-ink">
                    {cert.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">
                    {cert.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
