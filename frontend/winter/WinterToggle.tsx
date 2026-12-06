"use client";

import { Snowflake, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { WINTER_ENABLED } from "./config";
import { useWinter } from "./WinterProvider";

interface WinterToggleProps {
  variant?: "pill" | "menu";
  className?: string;
  onAfterToggle?: () => void;
}

export default function WinterToggle({
  variant = "pill",
  className,
  onAfterToggle,
}: WinterToggleProps) {
  const { isWinter, toggleWinter } = useWinter();

  if (!WINTER_ENABLED) {
    return null;
  }

  const ariaLabel = isWinter
    ? "Hide snow and switch to normal UI"
    : "Enable winter snow UI";
  const titleText = isWinter ? "Hide snow (Normal UI)" : "Winter UI";

  const handleClick = () => {
    toggleWinter();
    onAfterToggle?.();
  };

  if (variant === "menu") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        aria-pressed={isWinter}
        title={titleText}
        className={cn(
          "px-6 py-3 text-base font-medium transition-colors flex items-center justify-between cursor-pointer border-t border-zinc-900/80",
          isWinter
            ? "text-sky-200 bg-sky-500/10 hover:bg-sky-500/15"
            : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200",
          className
        )}
      >
        <span className="inline-flex items-center gap-2.5">
          {isWinter ? (
            <Snowflake className="w-4 h-4 text-sky-300 drop-shadow-[0_0_6px_rgba(56,189,248,0.7)]" />
          ) : (
            <Moon className="w-4 h-4 text-zinc-400" />
          )}
          <span>{isWinter ? "Hide snow (Normal UI)" : "Winter UI"}</span>
        </span>
        <span
          className={cn(
            "text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border",
            isWinter
              ? "bg-sky-400/15 border-sky-300/35 text-sky-200"
              : "bg-zinc-900 border-zinc-800 text-zinc-500"
          )}
        >
          {isWinter ? "ON" : "OFF"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-pressed={isWinter}
      title={titleText}
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-mono transition-all cursor-pointer",
        isWinter
          ? "bg-sky-500/12 border-sky-300/35 text-sky-200 hover:bg-sky-500/20 hover:border-sky-300/60 shadow-[0_0_16px_rgba(56,189,248,0.18)]"
          : "bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700",
        className
      )}
    >
      {isWinter ? (
        <Snowflake className="w-3.5 h-3.5 text-sky-300 drop-shadow-[0_0_6px_rgba(56,189,248,0.75)]" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-zinc-400" />
      )}
      <span className="hidden sm:inline">{isWinter ? "Snow" : "Winter"}</span>
    </button>
  );
}
