'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github, RefreshCw, Star } from 'lucide-react';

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
  const starred = useMemo(() => projects.filter(p => p.isFeatured).slice(0, 4), [projects]);
  const source = featuredOnly ? starred : projects;
  const visible = useMemo(() => category === 'All' ? source : source.filter(p => p.category === category), [source, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">{featuredOnly ? 'Four curated repositories · selected with the portfolio-featured topic' : `${projects.length} public repositories · Synced from GitHub`}</p>
        <button onClick={load} className="inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-2 font-sans text-xs uppercase tracking-wider text-primary hover:bg-sage">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh projects
        </button>
      </div>
      {!featuredOnly && <div className="flex flex-wrap gap-2">{categories.map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 font-sans text-xs transition ${category === item ? 'border-primary bg-primary text-white' : 'border-border bg-white text-muted hover:border-primary hover:text-primary'}`}>{item}</button>)}</div>}
      {error && <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">{error}</p>}
      {loading && projects.length === 0 && <p className="py-12 text-center text-muted">Gathering public repositories…</p>}
      {!loading && !error && visible.length === 0 && <p className="py-12 text-center text-muted">{featuredOnly ? 'No featured repositories yet. Add the GitHub topic portfolio-featured to up to four public repositories.' : 'No repositories in this category yet.'}</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((project, index) => <article key={project.id} className="group relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_8px_30px_rgba(45,49,38,.035)] transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_18px_45px_rgba(45,49,38,.09)]" style={{ animationDelay: `${index * 35}ms` }}>
          <div className="mb-5 flex items-start justify-between gap-3"><span className="font-sans text-[10px] uppercase tracking-[.2em] text-primary">{project.category}</span><span className="flex items-center gap-1 font-sans text-xs text-muted"><Star size={13}/>{project.stars}</span></div>
          <h3 className="text-2xl transition-colors group-hover:text-primary">{project.name}</h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">{project.language && <span className="rounded-full bg-sage px-3 py-1 font-sans text-[10px] text-forest">{project.language}</span>}{project.topics.slice(0, 3).map(topic => <span key={topic} className="rounded-full border border-border px-3 py-1 font-sans text-[10px] text-muted">{topic}</span>)}</div>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4"><a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider text-primary hover:underline"><Github size={15}/> Source <ArrowUpRight size={13}/></a>{project.homepage && <a href={project.homepage} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-sans text-xs text-muted hover:text-primary">Live demo <ArrowUpRight size={13}/></a>}</div>
        </article>)}
      </div>
      {lastUpdated && <p className="text-right font-sans text-[10px] uppercase tracking-wider text-muted">Last checked {new Date(lastUpdated).toLocaleString()}</p>}
    </div>
  );
}
