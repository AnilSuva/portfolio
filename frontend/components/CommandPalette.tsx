"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Sparkles,
  Layers,
  Hash,
  Copy,
  Check,
  ExternalLink,
  X,
  CornerDownLeft,
  Snowflake, /* WINTER-TEMP */
} from "lucide-react";
import { personalInfo, projects } from "@/data/portfolio";
import { WINTER_ENABLED } from "@/winter/config"; /* WINTER-TEMP */
import { useWinter } from "@/winter/WinterProvider"; /* WINTER-TEMP */
import {
  PORTFOLIO_EVENTS,
  openPortfolioChat,
  openProjectCaseStudy,
} from "@/lib/portfolioEvents";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: "AI Digital Clone" | "Case Studies" | "Navigate" | "Links" | "Theme"; /* WINTER-TEMP */
  title: string;
  subtitle: string;
  keywords: string;
  icon: "sparkles" | "layers" | "hash" | "copy" | "external" | "snowflake"; /* WINTER-TEMP */
  action: () => void;
  closeOnRun?: boolean;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { isWinter, toggleWinter } = useWinter(); /* WINTER-TEMP */

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          setIsOpen(false);
        } else {
          setQuery("");
          setActiveIndex(0);
          setIsOpen(true);
        }
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    const handleOpenEvent = () => {
      setQuery("");
      setActiveIndex(0);
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(PORTFOLIO_EVENTS.openCommandPalette, handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(PORTFOLIO_EVENTS.openCommandPalette, handleOpenEvent);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [isOpen]);

  const baseCommands = useMemo<CommandItem[]>(() => {
    const navigateTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(personalInfo.email);
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          setIsOpen(false);
        }, 900);
      } catch {
        window.location.href = `mailto:${personalInfo.email}`;
        setIsOpen(false);
      }
    };

    const aiCommands: CommandItem[] = [
      {
        id: "ai-pitch",
        group: "AI Digital Clone",
        title: "30-Second Recruiter Pitch",
        subtitle: "Executive summary of Anil's stack, projects & readiness",
        keywords: "recruiter pitch hire summary overview hr",
        icon: "sparkles",
        action: () =>
          openPortfolioChat(
            "Give me a concise 30-second recruiter pitch on Anil's strengths and projects."
          ),
      },
      {
        id: "ai-resume",
        group: "AI Digital Clone",
        title: "Request Resume & Hiring Availability",
        subtitle: "Ask Anil's Digital Clone for his CV link, CGPA & start date",
        keywords: "resume cv biodata availability intern junior job hire",
        icon: "sparkles",
        action: () =>
          openPortfolioChat(
            "Share Anil's resume link and internship or junior developer availability."
          ),
      },
      {
        id: "ai-omniplay",
        group: "AI Digital Clone",
        title: "Ask About OmniPlay Architecture & 16 Games",
        subtitle: "Cartridge plugin engine, Fastify /ws, 2–12P UNO No Mercy & PWA",
        keywords: "omniplay games phaser websocket multiplayer architecture anti cheat pwa light fingers",
        icon: "sparkles",
        action: () =>
          openPortfolioChat(
            "Explain OmniPlay's cartridge plugin architecture, 2–12P UNO No Mercy, and 16-game lineup."
          ),
      },
      {
        id: "ai-skills",
        group: "AI Digital Clone",
        title: "Ask About Technical Skills & Python",
        subtitle: "TypeScript, Next.js, Python, databases & DevOps exploration",
        keywords: "skills python docker postgres prisma tech stack",
        icon: "sparkles",
        action: () =>
          openPortfolioChat(
            "What technical skills does Anil have, including Python, backend, and DevOps?"
          ),
      },
    ];

    const caseStudyCommands: CommandItem[] = projects.map((project) => ({
      id: `case-${project.slug}`,
      group: "Case Studies",
      title: `Inspect ${project.title}`,
      subtitle: `${project.highlightBadge} — ${project.tagline}`,
      keywords: `${project.title} ${project.technologies.join(" ")} case study architecture`,
      icon: "layers",
      action: () => {
        navigateTo("projects");
        openProjectCaseStudy(project.slug);
      },
    }));

    const navCommands: CommandItem[] = [
      {
        id: "nav-about",
        group: "Navigate",
        title: "01. About & Now Snapshot",
        subtitle: "Bio, what Anil is building now & creative side",
        keywords: "about now snapshot building",
        icon: "hash",
        action: () => navigateTo("about"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        title: "02. Technical Skills",
        subtitle: "Interactive skill-to-project matrix",
        keywords: "skills languages frameworks",
        icon: "hash",
        action: () => navigateTo("skills"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        title: "03. Selected Work",
        subtitle: "OmniPlay (16 games), Laptop Builder, Blood Finder, Paytm Dummy",
        keywords: "projects work portfolio laptop builder",
        icon: "hash",
        action: () => navigateTo("projects"),
      },
      {
        id: "nav-education",
        group: "Navigate",
        title: "04. Education",
        subtitle: "B.E. Information Technology · GEC Bhavnagar",
        keywords: "education college degree gtu",
        icon: "hash",
        action: () => navigateTo("education"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        title: "05. Get In Touch",
        subtitle: "Contact form, email & social profiles",
        keywords: "contact message form email",
        icon: "hash",
        action: () => navigateTo("contact"),
      },
    ];

    const linkCommands: CommandItem[] = [
      {
        id: "link-email",
        group: "Links",
        title: copiedEmail ? "Copied Email Address!" : `Copy Email (${personalInfo.email})`,
        subtitle: "Copy Anil's direct email to clipboard",
        keywords: "copy email mail contact",
        icon: "copy",
        action: copyEmail,
        closeOnRun: false,
      },
      {
        id: "link-x",
        group: "Links",
        title: `Open X (${personalInfo.xAccount.handle})`,
        subtitle: "Everyday, unscripted build logs & updates",
        keywords: "x twitter social updates anilsuva31",
        icon: "external",
        action: () => window.open(personalInfo.xAccount.url, "_blank", "noopener,noreferrer"),
      },
      ...personalInfo.socials
        .filter((s) => s.name !== "Email" && s.name !== "X")
        .map((social) => ({
          id: `link-${social.name.toLowerCase()}`,
          group: "Links" as const,
          title: `Open ${social.name}`,
          subtitle: social.url,
          keywords: `${social.name} profile social`,
          icon: "external" as const,
          action: () => window.open(social.url, "_blank", "noopener,noreferrer"),
        })),
    ];

    const themeCommands: CommandItem[] = WINTER_ENABLED /* WINTER-TEMP */
      ? [{ /* WINTER-TEMP */
          id: "winter-toggle", /* WINTER-TEMP */
          group: "Theme", /* WINTER-TEMP */
          title: "Toggle Winter UI (Snow / Normal)", /* WINTER-TEMP */
          subtitle: isWinter ? "Active: Midnight Frost & Snow · Switch to Normal UI" : "Active: Normal Dark UI · Switch to Midnight Frost & Snow", /* WINTER-TEMP */
          keywords: "winter snow frost midnight theme toggle dark mode aurora", /* WINTER-TEMP */
          icon: "snowflake", /* WINTER-TEMP */
          action: toggleWinter, /* WINTER-TEMP */
        }] /* WINTER-TEMP */
      : []; /* WINTER-TEMP */

    return [...aiCommands, ...caseStudyCommands, ...navCommands, ...themeCommands, ...linkCommands]; /* WINTER-TEMP */
  }, [copiedEmail, isWinter, toggleWinter]); /* WINTER-TEMP */

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return baseCommands;

    const matches = baseCommands.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );

    const customAsk: CommandItem = {
      id: "custom-ask-clone",
      group: "AI Digital Clone",
      title: `Ask Digital Clone: "${query.trim()}"`,
      subtitle: "Send this custom question directly to Anil's AI assistant",
      keywords: query,
      icon: "sparkles",
      action: () => openPortfolioChat(query.trim()),
    };

    return [customAsk, ...matches];
  }, [baseCommands, query]);

  const executeCommand = (item: CommandItem) => {
    item.action();
    if (item.closeOnRun !== false) {
      setIsOpen(false);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredCommands.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredCommands[activeIndex];
      if (target) {
        executeCommand(target);
      }
    }
  };

  if (!isOpen) return null;

  const renderIcon = (item: CommandItem) => {
    if (item.id === "link-email" && copiedEmail) {
      return <Check className="w-4 h-4 text-emerald-400" />;
    }
    switch (item.icon) {
      case "sparkles":
        return <Sparkles className="w-4 h-4 text-emerald-400" />;
      case "layers":
        return <Layers className="w-4 h-4 text-emerald-400" />;
      case "copy":
        return <Copy className="w-4 h-4 text-zinc-400" />;
      case "external":
        return <ExternalLink className="w-4 h-4 text-zinc-400" />;
      case "snowflake": /* WINTER-TEMP */
        return <Snowflake className="w-4 h-4 text-sky-300" />; /* WINTER-TEMP */
      default:
        return <Hash className="w-4 h-4 text-zinc-400" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setIsOpen(false)}
    >
      <div
        data-winter="modal" /* WINTER-TEMP */
        className="w-full max-w-xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div
          data-winter="panel-bar" /* WINTER-TEMP */
          className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800/80 bg-zinc-900/50"
        >
          <Search className="w-4 h-4 text-emerald-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Ask Digital Clone, inspect OmniPlay, or jump to a section..."
            className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close command palette"
            className="p-1 text-zinc-500 hover:text-zinc-200 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {filteredCommands.map((item, idx) => {
            const isActive = idx === activeIndex;
            const prevGroup = idx > 0 ? filteredCommands[idx - 1].group : null;
            const showGroupHeader = item.group !== prevGroup;

            return (
              <div key={item.id}>
                {showGroupHeader && (
                  <div className="px-3 pt-2.5 pb-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    {item.group}
                  </div>
                )}
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => executeCommand(item)}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer",
                    isActive
                      ? "bg-emerald-500/10 border border-emerald-500/30"
                      : "border border-transparent hover:bg-zinc-900/70"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                      {renderIcon(item)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-zinc-100 truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-zinc-400 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <CornerDownLeft className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Hints */}
        <div
          data-winter="panel-bar" /* WINTER-TEMP */
          className="flex items-center justify-between px-4 py-2.5 border-t border-zinc-800/80 bg-zinc-900/40 text-[11px] font-mono text-zinc-500"
        >
          <span>↑↓ navigate · Enter select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
