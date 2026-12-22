'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github, RefreshCw, Star, ExternalLink } from 'lucide-react';

type Project = { id: number; name: string; description: string; url: string; homepage: string | null; language: string | null; topics: string[]; stars: number; isFeatured: boolean; updatedAt: string; category: string };
const categories = ['All', 'Research', 'Machine Learning', 'NLP & Language AI', 'Computer Vision', 'Graph & Representation Learning', 'AI Products & Engineering', 'Other Experiments'];

export function ProjectExplorer({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');

  async function load() {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/github-projects');
      if (!response.ok) throw new Error('GitHub is temporarily unavailable. Please try again.');
      const data = await response.json();
      setProjects(data.projects); setLastUpdated(data.fetchedAt);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not load projects.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  const source = useMemo(() => featuredOnly ? projects.filter(project => project.isFeatured).slice(0, 4) : projects, [projects, featuredOnly]);
  const visible = useMemo(() => category === 'All' ? source : source.filter(project => project.category === category), [source, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-[10px] uppercase tracking-[.17em] text-muted">{featuredOnly ? 'Four hand-selected repositories' : `${projects.length} public repositories · Live GitHub catalogue`}</p>
        <button onClick={load} className="inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-2 font-sans text-[10px] uppercase tracking-wider text-primary transition hover:bg-sage"><RefreshCw size={13} className={loading ? 'animate-spin' : ''}/> Refresh catalogue</button>
      </div>
      {!featuredOnly && <div className="flex flex-wrap gap-2">{categories.map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 font-sans text-[10px] uppercase tracking-wider transition ${category === item ? 'border-primary bg-primary text-white' : 'border-border bg-white text-muted hover:border-primary hover:text-primary'}`}>{item}</button>)}</div>}
      {error && <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{error}</p>}
      {loading && projects.length === 0 && <p className="py-12 text-center text-muted">Gathering public repositories…</p>}
      {!loading && !error && visible.length === 0 && <div className="rounded-2xl border border-dashed border-border bg-[#fbfaf6] px-6 py-12 text-center"><p className="text-2xl">A space for the work that matters.</p><p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted">{featuredOnly ? 'Choose up to four repositories in data/featured-projects.ts. No GitHub stars or special repository settings are needed.' : 'No repositories in this category yet.'}</p></div>}
      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((project, index) => <article key={project.id} className="project-card group" style={{ animationDelay: `${index * 45}ms` }}>
          <div className="flex items-center justify-between"><span className="font-sans text-[9px] uppercase tracking-[.2em] text-primary">{project.category}</span><span className="font-sans text-[10px] text-muted">0{index + 1}</span></div>
          <h3 className="mt-7 text-3xl transition-colors group-hover:text-primary">{project.name}</h3>
          <p className="mt-3 min-h-[76px] text-sm leading-7 text-muted">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{project.language && <span className="role-chip">{project.language}</span>}{project.topics.slice(0, 3).map(topic => <span key={topic} className="role-chip">{topic}</span>)}</div>
          <div className="mt-8 flex items-center justify-between border-t border-border pt-5"><a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[.15em] text-primary hover:underline"><Github size={14}/> View source <ArrowUpRight size={13}/></a>{project.homepage && <a href={project.homepage} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-[.12em] text-muted hover:text-primary">Live project <ExternalLink size={12}/></a>}</div>
        </article>)}
      </div>
      {lastUpdated && <p className="text-right font-sans text-[9px] uppercase tracking-wider text-muted">GitHub sync · {new Date(lastUpdated).toLocaleString()}</p>}
    </div>
  );
}
