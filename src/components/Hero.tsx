import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onResumeClick: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero({ onResumeClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pb-18 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3"
      >
        <span className="inline-flex items-center gap-2.5 border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {PROFILE.targetRole}
        </span>

        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <MapPin className="h-3.5 w-3.5 text-accent-text" strokeWidth={1.75} />
          {PROFILE.location}
        </span>
      </motion.div>

      <div className="max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
          className="font-display text-[clamp(2.75rem,6.6vw,5.4rem)] font-normal leading-[1.01] tracking-[-0.03em] text-ink"
        >
          Full-stack software built{' '}
          <span className="italic text-accent-text">from schema</span> to screen.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
          className="mt-7 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg"
        >
          I am <strong className="font-semibold text-ink">{PROFILE.name}</strong>,{' '}
          a {PROFILE.role} at Real Tech Systems. I combine Java and DSA
          fundamentals with React, TypeScript, Node.js, and Prisma to deliver
          scalable, user-focused web applications.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT }}
          className="mt-9 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#work"
            className="inline-flex h-12 items-center gap-2 border border-ink bg-ink px-6 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View Selected Work
            <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={onResumeClick}
            className="inline-flex h-12 items-center gap-2 border border-line-strong bg-surface px-6 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-200 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Download Resume
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <a
            href="#contact"
            className="px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-muted underline decoration-line-strong underline-offset-8 transition-colors duration-200 hover:text-accent-text hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT }}
        className="mt-16 grid grid-cols-2 border-y border-line sm:mt-20 md:grid-cols-4"
      >
        {KEY_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`py-6 pr-4 sm:py-7 ${
              idx % 2 === 1 ? 'border-l border-line pl-5 sm:pl-7' : ''
            } ${idx >= 2 ? 'border-t border-line md:border-l md:border-t-0 md:pl-7' : ''}`}
          >
            <p className="font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              {metric.value}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
              {metric.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
