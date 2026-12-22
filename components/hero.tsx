'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden rounded-[2rem] border border-border bg-[#fbfaf6] px-6 pb-10 pt-10 shadow-[0_24px_80px_rgba(35,48,37,.07)] sm:px-10 sm:pt-14 lg:px-14 lg:pb-14">
      <div className="pointer-events-none absolute -right-28 -top-36 h-[34rem] w-[34rem] rounded-full border border-[#d9dfd3]" />
      <div className="pointer-events-none absolute -right-8 -top-16 h-[24rem] w-[24rem] rounded-full border border-[#e5e4d8]" />
      <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <p className="mb-6 flex items-center gap-3 font-sans text-[10px] uppercase tracking-[.24em] text-primary"><span className="h-px w-10 bg-primary"/> AI Research / Machine Learning / Systems</p>
            <h1 className="max-w-4xl text-6xl leading-[.94] sm:text-7xl lg:text-[6.5rem]">Shridipa<br/><span className="hero-name-accent">Dhar.</span></h1>
            <p className="mt-8 max-w-2xl text-xl leading-9 text-muted sm:text-2xl">Research-minded engineer. Curious about intelligent systems. Focused on turning rigorous ideas into useful technology.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .12 }}>
            <p className="font-sans text-[10px] uppercase tracking-[.2em] text-primary">Across my work</p>
            <div className="mt-3 flex max-w-2xl flex-wrap gap-2"><span className="role-chip">Research</span><span className="role-chip">Machine Learning Engineering</span><span className="role-chip">Quantitative Research</span><span className="role-chip">Technical Leadership</span></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .2 }} className="flex flex-wrap items-center gap-3">
            <a href="#experience" className="btn-primary">Explore my work <ArrowDown size={15}/></a>
            <a href="/Shridipa_Dhar_Resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary"><Download size={15}/> Résumé</a>
            <a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github size={17}/></a>
            <a href="https://www.linkedin.com/in/shridipa-dhar-373b6231b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin size={17}/></a>
          </motion.div>
          <div className="border-t border-border pt-6 font-sans text-[10px] uppercase tracking-[.15em] text-muted">KIIT University · Computer Science & Engineering (AI & ML)</div>
        </div>

        <motion.div initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .12 }} className="relative mx-auto w-full max-w-[390px] lg:mr-2">
          <div className="absolute -right-4 -top-4 z-10 bg-[#213d30] px-4 py-3 text-[#f5f2e9] shadow-xl"><p className="font-sans text-[9px] uppercase tracking-[.2em]">Research · Build · Lead</p></div>
          <div className="portrait-frame">
            <img src="/profile-photo.png" alt="Portrait of Shridipa Dhar" className="h-full w-full object-cover object-center" width="900" height="1100" fetchPriority="high"/>
          </div>
          <div className="mt-4 flex items-center justify-between font-sans text-[9px] uppercase tracking-[.2em] text-muted"><span>AI Research Engineer</span><span>Portfolio / 2026</span></div>
        </motion.div>
      </div>
    </section>
  );
}
