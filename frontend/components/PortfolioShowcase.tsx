"use client";

import { useEffect, useState } from "react";
import { projects, ProjectItem } from "@/data/portfolio";
import { PORTFOLIO_EVENTS, OpenCaseStudyDetail } from "@/lib/portfolioEvents";
import Skills from "./Skills";
import Projects from "./Projects";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";

export default function PortfolioShowcase() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleOpenCaseStudy = (e: Event) => {
      const customEvent = e as CustomEvent<OpenCaseStudyDetail>;
      const slug = customEvent.detail?.slug;
      if (!slug) return;
      const found = projects.find((p) => p.slug === slug);
      if (found) {
        setActiveProject(found);
      }
    };

    window.addEventListener(PORTFOLIO_EVENTS.openCaseStudy, handleOpenCaseStudy);
    return () =>
      window.removeEventListener(PORTFOLIO_EVENTS.openCaseStudy, handleOpenCaseStudy);
  }, []);

  const handleToggleSkill = (skillName: string | null) => {
    setSelectedSkill((prev) => (prev === skillName ? null : skillName));
  };

  return (
    <>
      <Skills
        selectedSkill={selectedSkill}
        onSelectSkill={handleToggleSkill}
        onOpenProject={setActiveProject}
      />
      <Projects
        selectedSkill={selectedSkill}
        onClearSkill={() => setSelectedSkill(null)}
        onInspectProject={setActiveProject}
      />
      {activeProject && (
        <ProjectCaseStudyModal
          key={activeProject.slug}
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}
