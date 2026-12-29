import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  onResumeClick: () => void;
}

type CopyField = 'email' | 'phone' | null;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ContactSection({ onResumeClick }: ContactSectionProps) {
  const [copied, setCopied] = useState<CopyField>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => {
        setCopied((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setError(`Could not copy automatically. Please copy manually: ${value}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitted(false);

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );

    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-12 pt-18 sm:px-8 sm:pt-24"
    >
      <SectionHeader
        index="05"
        kicker="Contact"
        title="Let's build something reliable."
        description="Open to SDE 1 and full-stack software engineering roles. Reach out directly or open a draft via email."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="space-y-6"
        >
          <p className="max-w-md text-base leading-relaxed text-ink-secondary">
            Comfortable owning a module from database schema design to a
            responsive React UI. Based in {PROFILE.location} and ready to
            collaborate with engineering teams.
          </p>

          <div className="divide-y divide-line border-y border-line">
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent-text" strokeWidth={1.75} />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="truncate text-sm font-medium text-ink transition-colors hover:text-accent-text"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                className="inline-flex shrink-0 items-center gap-1.5 border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Copy email address"
              >
                {copied === 'email' ? (
                  <>
                    <Check className="h-3 w-3 text-accent-text" strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" strokeWidth={1.75} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent-text" strokeWidth={1.75} />
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="truncate text-sm font-medium text-ink transition-colors hover:text-accent-text"
                >
                  {PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                className="inline-flex shrink-0 items-center gap-1.5 border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Copy phone number"
              >
                {copied === 'phone' ? (
                  <>
                    <Check className="h-3 w-3 text-accent-text" strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" strokeWidth={1.75} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 py-4">
              <MapPin className="h-4 w-4 shrink-0 text-accent-text" strokeWidth={1.75} />
              <span className="text-sm text-ink-secondary">{PROFILE.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 border border-line-strong bg-surface px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 text-muted" strokeWidth={1.75} />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 border border-line-strong bg-surface px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 text-muted" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex h-10 items-center gap-2 border border-line-strong bg-surface px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-accent hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Resume PDF
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
            </button>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
          onSubmit={handleSubmit}
          noValidate
          className="border border-line bg-surface p-6 sm:p-8"
        >
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Send a message via email client
          </p>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-11 w-full border border-line-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 w-full border border-line-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a role, team, or project you want to discuss..."
                className="w-full resize-none border border-line-strong bg-canvas px-3.5 py-3 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none"
                required
              />
            </div>
          </div>

          {error ? (
            <p className="mt-4 text-xs font-medium text-accent-text" role="alert">
              {error}
            </p>
          ) : null}

          {submitted ? (
            <p className="mt-4 text-xs text-ink-secondary" role="status">
              Opening your default mail client with this draft to {PROFILE.email}.
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              className="inline-flex h-11 items-center gap-2 border border-ink bg-ink px-6 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Compose Email
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
              No backend storage
            </span>
          </div>
        </motion.form>
      </div>

      <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:flex-row sm:items-center">
        <p>© 2026 {PROFILE.name}</p>
        <div className="flex items-center gap-6">
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top
          </a>
          <span className="text-line-strong" aria-hidden="true">
            /
          </span>
          <span>React · TypeScript · Tailwind</span>
        </div>
      </footer>
    </section>
  );
}
