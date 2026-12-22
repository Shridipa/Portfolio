import { ArrowLeft, ArrowUpRight, BookOpen, Github, Sparkles } from 'lucide-react';
import { Footer, SectionTitle } from '@/components/common';
import { ProjectExplorer } from '@/components/project-explorer';

export default function MoreProjectsPage() {
  return (
    <div className="px-2 pb-24 pt-8 sm:px-4">
      <div className="mx-auto max-w-6xl">
        <a href="/#projects" className="mb-9 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[.18em] text-primary hover:underline"><ArrowLeft size={14}/> Back to portfolio</a>
        <section className="relative mb-16 overflow-hidden rounded-[2rem] bg-[#213d30] px-7 py-12 text-[#f5f2e9] shadow-[0_25px_75px_rgba(24,51,38,.16)] sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-28 h-[28rem] w-[28rem] rounded-full border border-white/10"/>
          <div className="pointer-events-none absolute -right-3 -top-8 h-[19rem] w-[19rem] rounded-full border border-white/10"/>
          <div className="relative">
            <p className="mb-6 flex items-center gap-2 font-sans text-[9px] uppercase tracking-[.24em] text-[#c9d5c7]"><Sparkles size={13}/> The project archive / GitHub synced</p>
            <h1 className="max-w-4xl text-5xl leading-[.98] text-[#f5f2e9] sm:text-7xl">A collection of <span className="italic text-[#c6d3c0]">questions, experiments</span> & things built.</h1>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#e0e6dc] sm:text-base">From research prototypes to machine-learning systems and useful software — explore the work by discipline and follow every project to its source.</p>
            <a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 font-sans text-[10px] uppercase tracking-[.15em] text-white transition hover:bg-white hover:text-[#213d30]"><Github size={15}/> GitHub profile <ArrowUpRight size={14}/></a>
          </div>
          <div className="relative mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:max-w-xl"><div><p className="text-2xl sm:text-3xl">01</p><p className="mt-1 font-sans text-[9px] uppercase tracking-wider text-[#c9d5c7]">Research</p></div><div><p className="text-2xl sm:text-3xl">02</p><p className="mt-1 font-sans text-[9px] uppercase tracking-wider text-[#c9d5c7]">ML systems</p></div><div><p className="text-2xl sm:text-3xl">03</p><p className="mt-1 font-sans text-[9px] uppercase tracking-wider text-[#c9d5c7]">Engineering</p></div></div>
        </section>
        <div className="mb-10"><p className="mb-3 font-sans text-[9px] uppercase tracking-[.2em] text-primary"><BookOpen size={12} className="mr-2 inline"/> Browse the catalogue</p><SectionTitle title="The full collection." subtitle="Filter public repositories by area, inspect the tools used, and open the source code." /></div>
        <ProjectExplorer/>
        <div className="mt-16 border-t border-border pt-8 text-center"><p className="font-sans text-[9px] uppercase tracking-[.2em] text-primary">Always evolving</p><p className="mt-3 text-2xl">Every project starts with a question.</p></div>
      </div>
      <Footer/>
    </div>
  );
}
