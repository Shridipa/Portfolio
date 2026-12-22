import { Hero } from '@/components/hero';
import { GitHubMetrics } from '@/components/github-metrics';
import { ProjectExplorer } from '@/components/project-explorer';
import { SectionTitle, Footer } from '@/components/common';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const achievements = [
  { value: 'Top 800', label: 'Scalar RL Hackathon', note: 'Reinforcement learning' },
  { value: '1,104', label: 'WorldQuant Brain', note: 'Reported global rank' },
  { value: '80+', label: 'Alpha contributions', note: 'Quantitative research' },
  { value: '8.49', label: 'CGPA', note: 'B.Tech CSE (AI & ML)' },
];

const experience = [
  { period: '2026 · Present', role: 'Research Intern', organisation: 'Indian Statistical Institute, Kolkata', description: 'Working on neural-network research, optimization and empirical evaluation.' },
  { period: '2025 · Present', role: 'Machine Learning Lead', organisation: 'KIIT Nexus', description: 'Leading student ML initiatives, workshops and collaborative technical learning.' },
  { period: '2026 · Ongoing', role: 'Independent quantitative research', organisation: 'WorldQuant Brain', description: 'Developing and evaluating alpha signals through statistical analysis and backtesting.' },
];

export default function HomePage() {
  return (
    <>
      <div id="about"><Hero /></div>

      <section id="experience" className="py-16">
        <SectionTitle title="Experience" subtitle="Research, quantitative modelling and technical leadership." />
        <div className="grid gap-4 lg:grid-cols-3">
          {experience.map((item) => (
            <article key={item.role} className="rounded-2xl border border-border bg-white p-6 shadow-soft">
              <p className="font-sans text-[10px] uppercase tracking-[.18em] text-primary">{item.period}</p>
              <h3 className="mt-4 text-2xl">{item.role}</h3>
              <p className="mt-2 font-sans text-xs uppercase tracking-wider text-muted">{item.organisation}</p>
              <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="achievements" className="py-16">
        <SectionTitle title="Selected achievements" subtitle="A concise view of milestones and measurable outcomes." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <article key={item.label} className="rounded-2xl border border-border bg-[#eeece2] p-6">
              <p className="font-sans text-[10px] uppercase tracking-[.18em] text-primary">{item.label}</p>
              <p className="mt-5 text-4xl">{item.value}</p>
              <p className="mt-2 text-sm text-muted">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <GitHubMetrics />

      <section id="projects" className="py-16">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle title="Featured projects" subtitle="Four selected repositories. Explore the complete archive for more work." />
          <a href="/more-projects" className="btn-primary inline-flex shrink-0 items-center gap-2">More projects <ArrowRight size={16}/></a>
        </div>
        <ProjectExplorer featuredOnly />
      </section>

      <section id="leadership" className="py-16">
        <SectionTitle title="Leadership" subtitle="Building a thoughtful, collaborative machine-learning community." />
        <div className="grid gap-6 rounded-3xl border border-border bg-white p-7 shadow-soft md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[.2em] text-primary">KIIT Nexus Society</p>
            <h3 className="mt-3 text-3xl">Machine Learning Lead</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">Leading AI/ML initiatives, organising technical workshops and supporting peer learning around experimentation, model design and research practices.</p>
          </div>
          <div className="border-l border-border pl-6">
            <p className="text-3xl">15+</p>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-wider text-muted">Students mentored*</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">*Keep this figure only if it is still accurate and supportable.</p>
      </section>

      <section id="resume" className="py-16">
        <div className="rounded-3xl border border-border bg-[#e9e9dd] p-8 sm:p-12">
          <p className="font-sans text-[10px] uppercase tracking-[.2em] text-primary">Curriculum vitae</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div><h2 className="max-w-2xl text-3xl sm:text-4xl">Interested in research, machine learning systems and quantitative modelling.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-muted">Explore my education, experience, selected work and technical skills.</p></div>
            <a href="/Shridipa_Dhar_Resume.pdf" target="_blank" rel="noreferrer" className="btn-primary inline-flex shrink-0 items-center gap-2"><ArrowRight size={16}/> View resume</a>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16">
        <SectionTitle title="Contact" subtitle="For research conversations, collaborations and opportunities." />
        <div className="grid gap-4 sm:grid-cols-3">
          <a href="mailto:dhar.shridipa@gmail.com" className="rounded-2xl border border-border bg-white p-6 hover:border-primary"><Mail size={19}/><p className="mt-4 text-lg">Email</p><p className="mt-1 text-xs text-muted">dhar.shridipa@gmail.com</p></a>
          <a href="https://github.com/Shridipa" target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-white p-6 hover:border-primary"><Github size={19}/><p className="mt-4 text-lg">GitHub</p><p className="mt-1 text-xs text-muted">github.com/Shridipa</p></a>
          <a href="https://www.linkedin.com/in/shridipa-dhar-373b6231b/" target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-white p-6 hover:border-primary"><Linkedin size={19}/><p className="mt-4 text-lg">LinkedIn</p><p className="mt-1 text-xs text-muted">Connect professionally</p></a>
        </div>
      </section>
      <Footer />
    </>
  );
}
