import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { ArrowRight, ArrowUpRight, Mail, Code2, Terminal, Database } from "lucide-react";
import { XIcon } from "@/components/Icons";
import OpenChatButton from "@/components/OpenChatButton";
import WinterAurora from "@/winter/WinterAurora"; /* WINTER-TEMP */

export default function Hero() {
  return (
    <div 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6 overflow-hidden"
    >
      {/* Premium Background Effects */}
      <WinterAurora> {/* WINTER-TEMP */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="absolute w-[800px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full mix-blend-screen" />
        </div>
      </WinterAurora> {/* WINTER-TEMP */}

      <div className="relative z-10 flex flex-col items-start max-w-5xl mx-auto w-full">
        {/* Step 1: Who I am */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-[1px] w-12 bg-emerald-500/50"></div>
          <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase">
            Hi, my name is {personalInfo.name}
          </span>
        </div>

        {/* Step 2: What I do */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-white leading-[1.1]">
          I engineer robust <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-600">
            digital experiences.
          </span>
        </h1>
        
        {/* Step 3: What I build / Positioning */}
        <h2 className="text-xl md:text-2xl text-zinc-300 font-medium mb-6 max-w-3xl leading-snug">
          Full-Stack Developer building modern web applications.
        </h2>

        <p className="text-lg text-zinc-400 max-w-2xl font-light mb-12 leading-relaxed">
          I work across the entire stack—designing responsive frontends, architecting scalable backends, designing databases, integrating APIs, managing authentication, and handling deployments.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 items-center">
          <Link 
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-colors duration-300"
          >
            View My Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link 
            href="#contact"
            className="flex items-center gap-2 px-8 py-4 rounded-lg font-medium border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white hover:border-zinc-700 transition-all duration-300"
          >
            <Mail className="w-4 h-4" />
            Get In Touch
          </Link>

          <OpenChatButton />
        </div>

        {/* Unscripted Everyday Updates on X */}
        <a
          data-winter="frost-pill" /* WINTER-TEMP */
          href={personalInfo.xAccount.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-7 inline-flex max-w-full items-center gap-3 px-4 py-2.5 rounded-xl sm:rounded-full bg-zinc-900/50 border border-zinc-800/80 hover:border-emerald-500/40 hover:bg-zinc-900/80 text-sm text-zinc-400 hover:text-zinc-200 transition-all duration-300"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <XIcon className="w-3.5 h-3.5 shrink-0 text-zinc-300 group-hover:text-emerald-400 transition-colors" />
          <span className="leading-snug">
            {personalInfo.xAccount.heroText}{" "}
            <span className="font-mono text-xs text-emerald-400 group-hover:underline underline-offset-4">
              {personalInfo.xAccount.handle}
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </a>

        {/* Tech Stack Mini Display */}
        <div className="mt-16 pt-8 border-t border-zinc-900/50 w-full flex flex-col md:flex-row items-center justify-between gap-6">
           <span className="text-sm font-mono text-zinc-500 uppercase tracking-widest">Core Capabilities</span>
           <div className="flex flex-wrap items-center justify-center gap-8">
             <div className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition-colors duration-300 cursor-default">
               <Terminal className="w-4 h-4" /> <span className="text-sm font-medium">Frontend</span>
             </div>
             <div className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition-colors duration-300 cursor-default">
               <Code2 className="w-4 h-4" /> <span className="text-sm font-medium">Backend</span>
             </div>
             <div className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition-colors duration-300 cursor-default">
               <Database className="w-4 h-4" /> <span className="text-sm font-medium">Database</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
