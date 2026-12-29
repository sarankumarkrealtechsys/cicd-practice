import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { FileWarning, X } from "lucide-react";
import { ContactSection } from "./components/ContactSection";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectModal } from "./components/ProjectModal";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { PROFILE, type ProjectItem } from "./data/portfolio";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const test = ;
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!resumeNotice) return;
    const timer = window.setTimeout(() => setResumeNotice(null), 6000);
    return () => window.clearTimeout(timer);
  }, [resumeNotice]);

  const handleSelectSkill = useCallback((skill: string) => {
    setActiveSkill((current) => {
      const next = current === skill ? null : skill;
      if (next) {
        const workSection = document.getElementById("work");
        workSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return next;
    });
  }, []);

  const handleResumeClick = useCallback(async () => {
    try {
      const response = await fetch(PROFILE.resumePath, { method: "HEAD" });
      const contentType = response.headers.get("content-type") ?? "";
      if (response.ok && contentType.includes("pdf")) {
        window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
        return;
      }
    } catch {
      // Fall through to graceful notice below when the PDF slot is not yet populated.
    }
    setResumeNotice(
      "Place your PDF at public/resume.pdf to enable direct resume downloads.",
    );
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.12em] focus:text-ink"
        >
          Skip to selected work
          {11}
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onResumeClick={handleResumeClick}
        />

        <main>
          <Hero onResumeClick={handleResumeClick} />
          <ProjectsSection
            activeSkill={activeSkill}
            onClearSkill={() => setActiveSkill(null)}
            onSelectProject={setSelectedProject}
          />
          <ExperienceSection />
          <SkillsSection
            activeSkill={activeSkill}
            onSelectSkill={handleSelectSkill}
          />
          <EducationSection />
          <ContactSection onResumeClick={handleResumeClick} />
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <AnimatePresence>
          {resumeNotice ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 border border-accent bg-surface p-4 shadow-xl"
            >
              <FileWarning
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                strokeWidth={1.75}
              />
              <p className="text-xs leading-relaxed text-ink-secondary">
                {resumeNotice}
              </p>
              <button
                type="button"
                onClick={() => setResumeNotice(null)}
                className="shrink-0 text-muted transition-colors hover:text-ink"
                aria-label="Dismiss resume notice"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
