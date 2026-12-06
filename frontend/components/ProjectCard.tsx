"use client";

import { ExternalLink, ArrowUpRight, Layers, ChevronRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  activeSkill?: string | null;
  isHighlighted?: boolean;
  isDimmed?: boolean;
  onInspect: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  activeSkill,
  isHighlighted = false,
  isDimmed = false,
  onInspect,
}: ProjectCardProps) {
  const {
    title,
    highlightBadge,
    description,
    technologies,
    architectureFlow,
    githubUrl,
    liveUrl,
  } = project;

  return (
    <div
      data-winter="snow-card" /* WINTER-TEMP */
      data-winter-highlighted={isHighlighted ? "true" : undefined} /* WINTER-TEMP */
      className={cn(
        "group relative flex flex-col h-full bg-zinc-900/40 border transition-all duration-300 rounded-xl overflow-hidden",
        isHighlighted
          ? "border-emerald-500/60 bg-emerald-950/10 shadow-[0_0_30px_rgba(16,185,129,0.08)]"
          : "border-zinc-800/80 hover:border-zinc-700",
        isDimmed && "opacity-45 hover:opacity-95"
      )}
    >
      {/* Top Bar (Browser/Window aesthetic + Badge) */}
      <div
        data-winter="card-topbar" /* WINTER-TEMP */
        className="h-10 w-full border-b border-zinc-800/80 bg-zinc-950/60 flex items-center justify-between px-4 gap-2"
      >
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 group-hover:bg-zinc-700 transition-colors" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 group-hover:bg-zinc-700 transition-colors delay-75" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 group-hover:bg-zinc-700 transition-colors delay-150" />
        </div>

        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          {isHighlighted && activeSkill ? `Uses ${activeSkill}` : highlightBadge}
        </span>
      </div>

      <div className="p-6 md:p-7 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3 gap-2">
          <h3 className="text-xl md:text-2xl font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
            {title}
          </h3>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} live demo`}
              className="text-zinc-500 hover:text-emerald-400 transition-colors shrink-0"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          )}
        </div>

        <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed mb-5 flex-1">
          {description}
        </p>

        {/* Mini Architecture Pipeline Preview */}
        <div className="mb-5 p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/70">
          <div className="flex items-center flex-wrap gap-1 text-[10px] font-mono text-zinc-400">
            {architectureFlow.map((node, idx) => (
              <span key={node.layer} className="inline-flex items-center gap-1">
                <span className="text-zinc-300">{node.layer}</span>
                {idx < architectureFlow.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-emerald-500/70" />
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="text-[11px] uppercase tracking-wider font-mono px-2.5 py-1 bg-zinc-950/50 border border-zinc-800 text-zinc-400 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-zinc-800/80 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:border-emerald-500/50 transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Case Study &amp; Architecture</span>
          </button>

          <div className="flex items-center gap-4">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                aria-label={`View ${title} source on GitHub`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>Repository</span>
              </a>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors ml-auto"
                aria-label={`Visit ${title} live demo`}
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
