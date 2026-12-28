"use client";

import { useEffect, useState } from "react";
import {
  X,
  ExternalLink,
  Layers,
  Gamepad2,
  Laptop,
  BookOpen,
  Cpu,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { GithubIcon } from "@/components/Icons";
import { openPortfolioChat } from "@/lib/portfolioEvents";
import { cn } from "@/lib/utils";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<"architecture" | "catalog">("architecture");
  const [catalogIdx, setCatalogIdx] = useState(0);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasCatalog = Boolean(project.catalogGroups && project.catalogGroups.length > 0);
  const activeCatalogGroup = project.catalogGroups?.[catalogIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        data-winter="modal" /* WINTER-TEMP */
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Window Header */}
        <div
          data-winter="panel-bar" /* WINTER-TEMP */
          className="flex items-start justify-between gap-4 px-6 py-5 bg-zinc-900/70 border-b border-zinc-800/80"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {project.highlightBadge}
              </span>
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="text-[11px] font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800"
                >
                  {metric}
                </span>
              ))}
            </div>
            <h3 id="case-study-title" className="text-2xl font-bold text-zinc-100">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 mt-1">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          data-winter="panel-bar" /* WINTER-TEMP */
          className="flex items-center gap-2 px-6 pt-3 pb-0 border-b border-zinc-800/80 bg-zinc-950"
        >
          <button
            type="button"
            onClick={() => setActiveTab("architecture")}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border-b-2 transition-colors cursor-pointer",
              activeTab === "architecture"
                ? "border-emerald-500 text-emerald-400"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Architecture &amp; Engineering</span>
          </button>

          {hasCatalog && (
            <button
              type="button"
              onClick={() => setActiveTab("catalog")}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border-b-2 transition-colors cursor-pointer",
                activeTab === "catalog"
                  ? "border-emerald-500 text-emerald-400"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              )}
            >
              {project.slug === "omniplay" ? (
                <Gamepad2 className="w-3.5 h-3.5" />
              ) : project.slug === "laptop-builder" ? (
                <Laptop className="w-3.5 h-3.5" />
              ) : (
                <BookOpen className="w-3.5 h-3.5" />
              )}
              <span>{project.catalogTabLabel || "Details & Modules"}</span>
            </button>
          )}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === "architecture" ? (
            <>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                {project.description}
              </p>

              {/* System Flow Diagram */}
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  <span>System Architecture Flow</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {project.architectureFlow.map((node, idx) => (
                    <div
                      key={node.layer}
                      data-winter="card" /* WINTER-TEMP */
                      className="relative flex flex-col p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/90"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                          0{idx + 1}. {node.layer}
                        </span>
                        {idx < project.architectureFlow.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden md:block" />
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-zinc-100 mb-1.5">
                        {node.title}
                      </h4>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Key Engineering Decisions
                </h4>
                <ul className="space-y-2.5">
                  {project.engineeringHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300 font-light leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {/* Category Pill Selector */}
              <div className="flex flex-wrap gap-2">
                {project.catalogGroups?.map((group, idx) => (
                  <button
                    key={group.name}
                    type="button"
                    onClick={() => setCatalogIdx(idx)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer border",
                      catalogIdx === idx
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                        : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                    )}
                  >
                    {group.name}
                  </button>
                ))}
              </div>

              {activeCatalogGroup && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCatalogGroup.items.map((game) => (
                    <div
                      key={game.name}
                      data-winter="card" /* WINTER-TEMP */
                      className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-zinc-100">
                          {game.name}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-emerald-400 shrink-0">
                          {game.modes}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {game.summary}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Action Footer */}
        <div
          data-winter="panel-bar" /* WINTER-TEMP */
          className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-zinc-900/60 border-t border-zinc-800/80"
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              openPortfolioChat(project.clonePrompt);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask Digital Clone About This</span>
          </button>

          <div className="flex items-center gap-3 ml-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-zinc-100 text-zinc-900 hover:bg-zinc-200 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
