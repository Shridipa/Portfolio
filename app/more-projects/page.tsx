import { ArrowLeft, ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { Footer, SectionTitle } from '@/components/common';
import { ProjectExplorer } from '@/components/project-explorer';

export default function MoreProjectsPage() {
  return (
    <div className="px-5 pb-24 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <a href="/#projects" className="mb-10 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[.16em] text-primary hover:underline"><ArrowLeft size={14}/> Back to portfolio</a>
        <div className="relative mb-14 overflow-hidden rounded-[2rem] border border-border bg-[#e9e9dd] px-7 py-12 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#b9c5b4] opacity-70"/>
          <div className="pointer-events-none absolute -right-2 -top-6 h-44 w-44 rounded-full border border-[#b9c5b4] opacity-70"/>
          <p className="mb-5 flex items-center gap-2 font-sans text-[10px] uppercase tracking-[.24em] text-primary"><BookOpen size={14}/> Selected work & experiments</p>
          <h1 className="max-w-3xl text-5xl leading-[1.04] sm:text-7xl">A growing collection of <span className="italic text-primary">ideas made tangible.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-muted">Research explorations, machine learning experiments and software systems — collected directly from my public GitHub repositories.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" className="btn-primary"><Github size={15}/> GitHub profile <ArrowUpRight size={14}/></a><span className="inline-flex items-center rounded-full border border-border bg-white/70 px-4 py-2 font-sans text-[10px] uppercase tracking-wider text-forest">Automatically refreshed</span></div>
        </div>
        <div className="mb-10"><SectionTitle title="The full collection" subtitle="Browse by discipline, inspect the tools behind each project, and follow the work back to its source." /></div>
        <ProjectExplorer />
        <div className="mt-16 border-t border-border pt-8 text-center"><p className="font-sans text-[10px] uppercase tracking-[.2em] text-primary">Always in progress</p><p className="mt-3 text-2xl">New experiments will find their place here.</p></div>
      </div>
      <Footer />
    </div>
  );
}
