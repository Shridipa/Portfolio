'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';

function BotanicalBranch({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 390" fill="none" className={className}>
      <path d="M28 366C78 286 114 208 139 24" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
      <path d="M73 291C27 277 10 245 18 207C55 211 81 237 73 291Z" stroke="currentColor" strokeWidth="1.1"/>
      <path d="M91 248C139 233 159 199 151 161C114 168 89 201 91 248Z" stroke="currentColor" strokeWidth="1.1"/>
      <path d="M111 177C70 161 56 130 70 97C103 110 120 141 111 177Z" stroke="currentColor" strokeWidth="1.1"/>
      <path d="M127 111C164 94 174 64 157 34C129 48 116 77 127 111Z" stroke="currentColor" strokeWidth="1.1"/>
      <path d="M71 290L34 221M92 247L139 176M111 176L81 116M127 110L155 49" stroke="currentColor" strokeWidth=".8" opacity=".7"/>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero-canvas relative isolate flex min-h-[calc(100svh-5rem)] w-full items-center overflow-hidden px-6 py-14 sm:px-10 lg:px-[8vw]">
      <svg aria-hidden="true" className="absolute h-0 w-0"><filter id="portrait-background-tone" colorInterpolationFilters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -.6 -.6 1.2 0 0" result="blueMaskSource"/><feComponentTransfer in="blueMaskSource" result="blueMask"><feFuncA type="linear" slope="12" intercept="-1.6"/></feComponentTransfer><feFlood floodColor="#e8ece2" result="sage"/><feComposite in="sage" in2="blueMask" operator="in" result="recolored"/><feComposite in="SourceGraphic" in2="blueMask" operator="out" result="subject"/><feMerge><feMergeNode in="recolored"/><feMergeNode in="subject"/></feMerge></filter></svg>
      <div className="hero-grain pointer-events-none absolute inset-0"/>
      <div className="pointer-events-none absolute -right-12 top-0 h-full w-[55%] bg-[radial-gradient(ellipse_at_65%_48%,rgba(211,222,207,.7),rgba(245,242,233,0)_67%)]"/>
      <BotanicalBranch className="leaf-line pointer-events-none absolute right-[3%] top-[7%] hidden h-[70%] w-auto lg:block"/>
      <BotanicalBranch className="leaf-line pointer-events-none absolute -bottom-24 left-[43%] h-56 w-auto rotate-[-30deg] opacity-40 sm:left-[48%]"/>
      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-8 lg:grid-cols-[1.12fr_.88fr] lg:gap-0">
        <div className="relative z-10 space-y-8 lg:py-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <p className="mb-7 flex items-center gap-3 font-sans text-[10px] uppercase tracking-[.27em] text-primary"><span className="h-px w-12 bg-primary"/> Research · Machine Learning · Systems</p>
            <h1 className="max-w-4xl text-[4.5rem] leading-[.86] sm:text-[6.5rem] lg:text-[8.4rem]">Shridipa<br/><span className="hero-name-accent">Dhar.</span></h1>
            <p className="mt-9 max-w-2xl text-xl leading-9 text-muted sm:text-[1.55rem] sm:leading-[1.65]">I build intelligent systems with a researcher’s curiosity and an engineer’s instinct for turning ideas into working technology.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .12 }}>
            <p className="font-sans text-[9px] uppercase tracking-[.22em] text-primary">Currently across</p>
            <div className="mt-3 flex max-w-2xl flex-wrap gap-x-5 gap-y-2 font-sans text-[11px] tracking-wide text-muted"><span>Vice President · KRS</span><span>ML Lead · KIIT</span><span>Research Consultant · WorldQuant</span></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .2 }} className="flex flex-wrap items-center gap-3 pt-2">
            <a href="#experience" className="btn-primary">Explore my work <ArrowDown size={15}/></a>
            <a href="/Shridipa_Dhar_Resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary"><Download size={15}/> Résumé</a>
            <a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github size={17}/></a>
            <a href="https://www.linkedin.com/in/shridipa-dhar-373b6231b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin size={17}/></a>
          </motion.div>
          <div className="flex items-center gap-3 pt-5 font-sans text-[9px] uppercase tracking-[.16em] text-muted"><span className="h-px w-8 bg-[#a78b5b]"/> KIIT University · Computer Science & Engineering (AI & ML)</div>
        </div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .85, delay: .1 }} className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-8 lg:py-0">
          <div className="portrait-halo absolute left-1/2 top-1/2 aspect-square w-[min(82vw,386px)] -translate-x-1/2 -translate-y-1/2 rounded-full"/>
          <div className="absolute left-1/2 top-1/2 aspect-square w-[min(88vw,414px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#a78b5b]/45"/>
          <div className="relative z-10 aspect-square w-[min(76vw,350px)] overflow-hidden rounded-full border-[7px] border-[#f5f2e9] bg-[#e8ece2] shadow-[0_20px_55px_rgba(36,40,32,.16)] ring-1 ring-[#a78b5b]/45 sm:w-[350px]">
            <img src="/profile-photo.webp" alt="Portrait of Shridipa Dhar" className="h-full w-full rounded-full object-cover object-center" style={{ filter: 'url(#portrait-background-tone)' }} width="400" height="400" fetchPriority="high"/>
          </div>
          <div className="absolute bottom-5 right-2 z-20 hidden rotate-90 font-sans text-[9px] uppercase tracking-[.28em] text-primary sm:block">AI Research Engineer</div>
        </motion.div>
      </div>
      <div className="absolute bottom-5 right-7 hidden font-sans text-[9px] uppercase tracking-[.2em] text-muted lg:block">Scroll to explore ↓</div>
    </section>
  );
}
