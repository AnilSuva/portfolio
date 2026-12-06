"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { skills, projects, SkillCategory, ProjectItem } from "@/data/portfolio";
import { openPortfolioChat } from "@/lib/portfolioEvents";
import { cn } from "@/lib/utils";
import { Sparkles, X, ArrowDown, ArrowUpRight } from "lucide-react";

const CATEGORIES: ("All" | SkillCategory)[] = [
  "All",
  "Languages",
  "Frontend",
  "Backend & DB",
  "DevOps & Tools",
];

interface SkillsProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
  onOpenProject: (project: ProjectItem) => void;
}

export default function Skills({
  selectedSkill,
  onSelectSkill,
  onOpenProject,
}: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>("All");

  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const selectedSkillObj = selectedSkill
    ? skills.find((s) => s.name === selectedSkill)
    : null;

  const matchingProjects = selectedSkill
    ? projects.filter((p) => p.matchedSkills.includes(selectedSkill))
    : [];

  return (
    <section id="skills" className="py-24 px-6 relative border-t border-zinc-900/50">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white flex items-center gap-4">
              <span className="text-emerald-500 font-mono text-sm">02.</span>
              Technical Skills
            </h2>
            <div className="w-12 h-[1px] bg-emerald-500/50 mb-4"></div>
            <p className="text-sm text-zinc-400 font-light">
              Click any skill to highlight matching projects below or inspect where it&apos;s applied.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            data-winter="frost-bar" /* WINTER-TEMP */
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer border",
                  activeCategory === category
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                    : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Active Skill-to-Project Context Banner */}
        {selectedSkillObj && (
          <div
            data-winter="card" /* WINTER-TEMP */
            data-winter-static="true" /* WINTER-TEMP */
            className="mb-8 p-4 sm:p-5 rounded-xl bg-zinc-900/60 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  {selectedSkillObj.name}
                </span>
                <span className="text-zinc-600">•</span>
                <span className="text-xs text-zinc-400">{selectedSkillObj.category}</span>
              </div>
              <p className="text-sm text-zinc-300 font-light">
                {selectedSkillObj.note}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {matchingProjects.length > 0 ? (
                <>
                  {matchingProjects.map((proj) => (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => onOpenProject(proj)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                    >
                      <span>{proj.title}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  ))}
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                  >
                    <span>See Below</span>
                    <ArrowDown className="w-3 h-3" />
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    openPortfolioChat(
                      `How does Anil use ${selectedSkillObj.name} in his projects and coursework?`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask Digital Clone about {selectedSkillObj.name}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                aria-label="Clear selected skill"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill === skill.name;
            const matchCount = projects.filter((p) =>
              p.matchedSkills.includes(skill.name)
            ).length;

            return (
              <button
                key={skill.name}
                type="button"
                data-winter="card" /* WINTER-TEMP */
                data-winter-highlighted={isSelected ? "true" : undefined} /* WINTER-TEMP */
                onClick={() => onSelectSkill(skill.name)}
                aria-pressed={isSelected}
                className={cn(
                  "group relative flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300 cursor-pointer text-left",
                  isSelected
                    ? "bg-emerald-500/10 border-emerald-500/50 shadow-[0_0_24px_rgba(16,185,129,0.12)]"
                    : "bg-zinc-900/30 border-zinc-800/80 hover:border-zinc-700"
                )}
              >
                {matchCount > 0 && (
                  <span
                    className={cn(
                      "absolute top-2.5 right-2.5 text-[10px] font-mono px-1.5 py-0.5 rounded border transition-colors",
                      isSelected
                        ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                        : "bg-zinc-950/70 border-zinc-800 text-zinc-500 group-hover:text-zinc-300"
                    )}
                    title={`Used in ${matchCount} project${matchCount > 1 ? "s" : ""}`}
                  >
                    {matchCount}
                  </span>
                )}

                <div className="w-10 h-10 mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={skill.icon}
                    alt={`${skill.name} logo`}
                    className={cn(
                      "max-w-full max-h-full object-contain transition-all duration-300",
                      isSelected
                        ? "grayscale-0 opacity-100"
                        : "grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100",
                      skill.invertDark ? "invert" : ""
                    )}
                    loading="lazy"
                  />
                </div>
                <span
                  className={cn(
                    "text-xs font-mono tracking-wider transition-colors text-center uppercase",
                    isSelected
                      ? "text-emerald-300"
                      : "text-zinc-500 group-hover:text-zinc-300"
                  )}
                >
                  {skill.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
