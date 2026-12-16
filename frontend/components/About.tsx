"use client";

import { ArrowUpRight, Rocket, GraduationCap, Film, Sparkles } from "lucide-react";
import { XIcon } from "@/components/Icons";
import { personalInfo, nowSnapshot } from "@/data/portfolio";
import { openPortfolioChat } from "@/lib/portfolioEvents";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative border-t border-zinc-900/50">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="w-full md:w-1/3">
            <h2 className="text-3xl font-bold mb-6 text-white flex items-center gap-4">
              <span className="text-emerald-500 font-mono text-sm">01.</span>
              About Me
            </h2>
            <div className="w-12 h-[1px] bg-emerald-500/50 mb-8"></div>
          </div>

          <div className="w-full md:w-2/3 relative">
            <div
              data-winter="snow-card" /* WINTER-TEMP */
              data-winter-bio="true" /* WINTER-TEMP */
              className="space-y-6 text-zinc-400 leading-relaxed text-lg font-light"
            >
              <p>
                I&apos;m a full-stack developer who enjoys building things that genuinely interest me. I like learning by getting my hands dirty—whether that&apos;s building a feature, figuring out how something works, or breaking things and fixing them along the way.
              </p>
              <p>
                I work primarily with TypeScript, Next.js, React, PostgreSQL, MongoDB, Express, WebSockets, and Tailwind CSS.
              </p>
              <p>
                I usually learn new technologies through tutorials and then reinforce them by building something with them. That&apos;s how I learned concepts like cookies—rather than just learning the theory, I implemented them in a real project and figured things out along the way.
              </p>
              <p>
                {personalInfo.xAccount.aboutText}{" "}
                <a
                  href={personalInfo.xAccount.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium underline underline-offset-4 decoration-emerald-500/40 hover:decoration-emerald-400 transition-colors"
                >
                  <XIcon className="w-3.5 h-3.5 inline" />
                  <span>{personalInfo.xAccount.handle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 inline" />
                </a>
                .
              </p>
            </div>

            {/* Minimalist Decoration */}
            <div className="absolute -left-6 top-2 bottom-2 w-[1px] bg-gradient-to-b from-emerald-500/20 via-zinc-800/50 to-transparent hidden md:block"></div>
          </div>
        </div>

        {/* Bento "Now" Section */}
        <div className="mt-16 pt-12 border-t border-zinc-900/70">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                Now &amp; Beyond Code
              </span>
            </div>
            <span className="text-xs font-mono text-zinc-600 hidden sm:inline">
              LIVE SNAPSHOT
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Building Now */}
            <div
              data-winter="snow-card" /* WINTER-TEMP */
              className="md:col-span-7 p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
                  <Rocket className="w-4 h-4" />
                  <span>Building &amp; Exploring</span>
                </div>
                <ul className="space-y-2.5 text-sm text-zinc-300 font-light">
                  {nowSnapshot.building.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-emerald-500 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap gap-2">
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-zinc-950/60 border border-zinc-800 text-zinc-400">
                  16 Playable Games
                </span>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-zinc-950/60 border border-zinc-800 text-zinc-400">
                  2–12P UNO &amp; PWA
                </span>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-zinc-950/60 border border-zinc-800 text-zinc-400">
                  Docker &amp; Web3
                </span>
              </div>
            </div>

            {/* Unscripted on X */}
            <a
              data-winter="snow-card" /* WINTER-TEMP */
              href={personalInfo.xAccount.url}
              target="_blank"
              rel="noopener noreferrer"
              className="md:col-span-5 group p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 group-hover:text-emerald-400 transition-colors">
                    <XIcon className="w-3.5 h-3.5" />
                    <span>{personalInfo.xAccount.handle}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-base font-semibold text-zinc-100 mb-2">
                  {personalInfo.xAccount.cardTitle}
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  {personalInfo.xAccount.cardDescription}
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 group-hover:underline underline-offset-4">
                Check out daily feed →
              </span>
            </a>

            {/* Academic & Role Readiness */}
            <div
              data-winter="snow-card" /* WINTER-TEMP */
              className="md:col-span-5 p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
                  <GraduationCap className="w-4 h-4" />
                  <span>Status &amp; Readiness</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-zinc-100">
                    {nowSnapshot.academic.status}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                    {nowSnapshot.academic.cgpa}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  {nowSnapshot.academic.availability}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openPortfolioChat(
                    "Share Anil's resume link and internship or junior developer availability."
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer self-start"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Digital Clone for CV &amp; availability →</span>
              </button>
            </div>

            {/* Creative Side & Endgame Goal */}
            <div
              data-winter="snow-card" /* WINTER-TEMP */
              className="md:col-span-7 p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
                  <Film className="w-4 h-4" />
                  <span>Creative Side &amp; Long-Term Goal</span>
                </div>
                <p className="text-sm text-zinc-300 font-light leading-relaxed mb-2">
                  {nowSnapshot.creative.roadmap}. Outside engineering, I edit videos in{" "}
                  <span className="text-zinc-100 font-normal">{nowSnapshot.creative.editing}</span>.
                </p>
                <p className="text-xs text-zinc-500 font-mono">
                  Into: {nowSnapshot.creative.favorites}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
