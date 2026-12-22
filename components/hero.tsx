'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative pt-8 pb-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="mb-5 flex items-center gap-3 font-sans text-xs uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-9 bg-primary" /> Research · Machine Learning · Systems
            </p>
            <h1 className="max-w-4xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
              Shridipa<br /><span className="italic text-primary">Dhar.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-muted sm:text-2xl">
              I explore how learning systems work — and build thoughtful, evidence-led applications of machine learning.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="max-w-2xl border-l-2 border-primary pl-6">
            <p className="font-sans text-xs uppercase tracking-[0.18em] text-primary">Currently</p>
            <p className="mt-2 text-base leading-8 text-text">
              Research Intern at the Indian Statistical Institute, Kolkata, with interests spanning neural networks, optimization, retrieval systems and quantitative modelling.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.18 }} className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">Explore selected work <ArrowDown size={16} /></a>
            <a href="/Shridipa_Dhar_Resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary"><Download size={16} /> Curriculum vitae</a>
            <a href="https://github.com/Shridipa" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn-link"><Github size={17} /></a>
            <a href="https://www.linkedin.com/in/shridipa-dhar-373b6231b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn-link"><Linkedin size={17} /></a>
          </motion.div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 font-sans text-xs uppercase tracking-[0.13em] text-muted">
            <span>KIIT University · B.Tech CSE (AI & ML)</span>
            <span>ISI Kolkata</span>
            <span>KIIT Nexus · ML Lead</span>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.12 }} className="relative mx-auto w-full max-w-[390px]">
          <div className="absolute -right-5 -top-5 h-28 w-28 border-r border-t border-primary/40" />
          <div className="absolute -bottom-5 -left-5 h-28 w-28 border-b border-l border-primary/40" />
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-sage p-3">
            <div className="relative h-full w-full overflow-hidden bg-paper-deep">
              <Image src="/profile-photo.webp" alt="Portrait of Shridipa Dhar" fill priority className="object-cover" sizes="(max-width: 768px) 85vw, 390px" />
            </div>
          </div>
          <p className="mt-4 text-right font-sans text-[10px] uppercase tracking-[0.2em] text-muted">A little about the researcher</p>
        </motion.div>
      </div>
    </section>
  );
}
