import { Hero } from '@/components/hero';
import { ChristmasSnow } from '@/components/christmas-snow';
import { GitHubMetrics } from '@/components/github-metrics';
import { PortfolioRadar } from '@/components/portfolio-radar';
import { ProjectExplorer } from '@/components/project-explorer';
import { SectionTitle, Footer } from '@/components/common';
import { ArrowUpRight, Github, Linkedin, Mail, FileText } from 'lucide-react';

const roles = [
  { index: '01', type: 'Leadership', title: 'Vice President', organisation: 'KRS', detail: 'Supporting the society’s direction, community and collaborative initiatives.' },
  { index: '02', type: 'Leadership', title: 'Machine Learning Lead', organisation: 'KIIT', detail: 'Leading machine-learning initiatives and technical learning within the student community.' },
  { index: '03', type: 'Quantitative research', title: 'Research Consultant', organisation: 'WorldQuant', detail: 'Contributing research perspective to quantitative modelling and alpha research.' },
  { index: '04', type: 'Industry experience', title: 'Machine Learning Engineer', organisation: 'Cyveon Systems', detail: 'Applying machine-learning methods to practical engineering work.' },
  { index: '05', type: 'Research experience', title: 'Summer Research Intern', organisation: 'Indian Statistical Institute, Kolkata', detail: 'Summer internship experience in a research environment, working with machine-learning concepts.' },
];

export default function HomePage() {
  return (
    <>
      <ChristmasSnow />
      <div id="about"><Hero /></div>

      <section id="experience" className="w-full px-6 py-20 sm:px-10 lg:px-[8vw]">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle title="Where research meets execution." subtitle="A compact overview of the roles, teams and research environments shaping my work." />
          <p className="max-w-xs pb-12 font-sans text-[10px] uppercase leading-6 tracking-[.18em] text-muted">Leadership / Research / Engineering</p>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-[#fbfaf6] shadow-[0_22px_70px_rgba(35,48,37,.07)]">
          {roles.map((role, index) => (
            <article key={role.index} className={`group grid gap-4 px-6 py-7 transition-colors duration-300 hover:bg-[#edf0e8] sm:px-9 lg:grid-cols-[72px_1fr_1.1fr] lg:items-center ${index !== roles.length - 1 ? 'border-b border-border' : ''}`}>
              <span className="font-sans text-xs tracking-[.2em] text-[#9a987f]">{role.index}</span>
              <div>
                <p className="font-sans text-[9px] uppercase tracking-[.2em] text-primary">{role.type}</p>
                <h3 className="mt-2 text-2xl sm:text-[1.7rem]">{role.title}</h3>
                <p className="mt-1 font-sans text-xs uppercase tracking-[.12em] text-muted">{role.organisation}</p>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted lg:justify-self-end">{role.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="achievements" className="w-full py-0">
        <div className="relative w-full overflow-hidden bg-[#213d30] px-6 py-14 text-[#f5f2e9] sm:px-10 sm:py-16 lg:px-[8vw]">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-5 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <p className="font-sans text-[10px] uppercase tracking-[.24em] text-[#c9d5c7]">The work, at a glance</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div><p className="text-4xl sm:text-5xl">05</p><p className="mt-3 font-sans text-[10px] uppercase tracking-[.16em] text-[#c9d5c7]">Research, industry & leadership roles</p></div>
            <div><p className="text-4xl sm:text-5xl">02</p><p className="mt-3 font-sans text-[10px] uppercase tracking-[.16em] text-[#c9d5c7]">Leadership positions</p></div>
            <div><p className="text-4xl sm:text-5xl">01</p><p className="mt-3 font-sans text-[10px] uppercase tracking-[.16em] text-[#c9d5c7]">Research institute experience</p></div>
            <div><p className="text-4xl sm:text-5xl">01</p><p className="mt-3 font-sans text-[10px] uppercase tracking-[.16em] text-[#c9d5c7]">ML engineering role</p></div>
          </div>
          <p className="mt-10 max-w-2xl border-t border-white/15 pt-6 text-sm leading-7 text-[#e2e7dc]">I work across research, quantitative thinking and applied machine learning — bringing a practical engineering mindset to questions that deserve careful investigation.</p>
        </div>
      </section>

      <GitHubMetrics />
      <PortfolioRadar />

      <section id="languages" className="w-full border-y border-[#d8d9ce] bg-[#f3f1e8] px-6 py-12 sm:px-10 lg:px-[8vw]">
        <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-[minmax(180px,.7fr)_2fr] md:items-center">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[.18em] text-primary">Beyond code</p>
            <h2 className="mt-2 text-2xl sm:text-3xl">Languages I speak</h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-10">
            {['English', 'Hindi', 'Bengali', 'German', 'French'].map((language, index) => (
              <span key={language} className="group inline-flex items-center gap-3 text-xl text-[#34382f] transition-colors hover:text-primary sm:text-2xl">
                <span className="font-sans text-xs tracking-[.12em] text-[#9a987f]">0{index + 1}</span>
                <span>{language}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="w-full px-6 py-20 sm:px-10 lg:px-[8vw]">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 font-sans text-[10px] uppercase tracking-[.22em] text-primary">Selected work / 01—04</p><SectionTitle title="Ideas, built and tested." subtitle="A hand-picked set of projects from my public GitHub work." /></div>
          <a href="/more-projects" className="btn-primary mb-12 inline-flex shrink-0 items-center gap-2">Explore all projects <ArrowUpRight size={16}/></a>
        </div>
        <ProjectExplorer featuredOnly />
      </section>

      <section id="resume" className="w-full px-6 py-14 sm:px-10 lg:px-[8vw]">
        <div className="relative overflow-hidden border-y border-[#c6cbb9] bg-gradient-to-br from-[#e9ece2] via-[#f0eee4] to-[#e5e9df] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#c6cbb9]" />
          <div className="pointer-events-none absolute right-12 top-10 text-3xl text-[#8b9a83]/60" aria-hidden="true">❄</div>
          <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-12">
            <div className="max-w-3xl">
              <p className="mb-5 flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[.18em] text-primary"><span aria-hidden="true">✧</span> Curriculum vitae</p>
              <h2 className="text-4xl leading-[1.12] sm:text-5xl lg:text-6xl">A closer look at the work behind the work.</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">Education, experience, research and selected engineering projects — in one place.</p>
            </div>
            <a href="/Shridipa_Dhar_Resume.pdf" target="_blank" rel="noreferrer" className="btn-primary inline-flex min-h-14 shrink-0 items-center justify-center gap-3 self-start px-7 text-base md:self-center"><FileText size={18}/> View résumé <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </section>

      <section id="contact" className="w-full px-6 py-20 sm:px-10 lg:px-[8vw]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div><p className="mb-3 font-sans text-[10px] uppercase tracking-[.22em] text-primary">Open to thoughtful conversations</p><h2 className="max-w-xl text-5xl leading-[1.04] sm:text-6xl">Let’s build something <span className="italic text-primary">meaningful.</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-muted">For research collaborations, machine-learning engineering and opportunities at the intersection of AI and applied research.</p></div>
          <div className="grid gap-3 sm:grid-cols-3">
            <a href="mailto:dhar.shridipa@gmail.com" className="contact-tile"><Mail size={18}/><span>Email</span><ArrowUpRight size={14}/></a>
            <a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" className="contact-tile"><Github size={18}/><span>GitHub</span><ArrowUpRight size={14}/></a>
            <a href="https://www.linkedin.com/in/shridipa-dhar-373b6231b/" target="_blank" rel="noreferrer" className="contact-tile"><Linkedin size={18}/><span>LinkedIn</span><ArrowUpRight size={14}/></a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
