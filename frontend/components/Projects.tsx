"use client";

import { projects, ProjectItem } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import { X } from "lucide-react";

interface ProjectsProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
  onInspectProject: (project: ProjectItem) => void;
}

export default function Projects({
  selectedSkill,
  onClearSkill,
  onInspectProject,
}: ProjectsProps) {
  const hasAnyMatches = selectedSkill
    ? projects.some((p) => p.matchedSkills.includes(selectedSkill))
    : false;

  const matchCount = selectedSkill
    ? projects.filter((p) => p.matchedSkills.includes(selectedSkill)).length
    : projects.length;

  return (
    <section id="projects" className="py-24 px-6 relative border-t border-zinc-900/50">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-3xl font-bold text-white flex items-center gap-4">
              <span className="text-emerald-500 font-mono text-sm">03.</span>
              Selected Work
            </h2>

            {selectedSkill && hasAnyMatches && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 self-start sm:self-auto">
                <span>
                  Highlighting {matchCount} project{matchCount > 1 ? "s" : ""} using {selectedSkill}
                </span>
                <button
                  type="button"
                  onClick={onClearSkill}
                  aria-label="Clear project skill filter"
                  className="p-0.5 rounded-full hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="w-12 h-[1px] bg-emerald-500/50 mb-8"></div>
          <p className="text-zinc-400 font-light max-w-2xl text-lg">
            A selection of my shipped work—inspect any card&apos;s architecture flow, engineering decisions, and live systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const isMatch =
              selectedSkill && hasAnyMatches
                ? project.matchedSkills.includes(selectedSkill)
                : false;
            const isDimmed = Boolean(selectedSkill && hasAnyMatches && !isMatch);

            return (
              <ProjectCard
                key={project.slug}
                project={project}
                activeSkill={selectedSkill}
                isHighlighted={isMatch}
                isDimmed={isDimmed}
                onInspect={onInspectProject}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
