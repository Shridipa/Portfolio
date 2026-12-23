'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

type Project = { category: string };
type Feed = { projects?: Project[] };

const dimensions = [
  { key: 'Research', label: 'Research' },
  { key: 'Machine Learning', label: 'Machine learning' },
  { key: 'NLP & Language AI', label: 'Language AI' },
  { key: 'Computer Vision', label: 'Computer vision' },
  { key: 'Graph & Representation Learning', label: 'Graph learning' },
  { key: 'AI Products & Engineering', label: 'AI engineering' },
];

export function PortfolioRadar() {
  const [counts, setCounts] = useState<number[] | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/api/github-projects')
      .then(response => response.ok ? response.json() as Promise<Feed> : Promise.reject())
      .then(data => {
        if (!alive) return;
        const projects = data.projects ?? [];
        setCounts(dimensions.map(item => projects.filter(project => project.category === item.key).length));
      })
      .catch(() => { if (alive) setCounts([]); });
    return () => { alive = false; };
  }, []);

  const total = counts?.reduce((sum, count) => sum + count, 0) ?? 0;
  const max = Math.max(1, ...(counts ?? [1]));
  const cx = 250, cy = 210, radius = 132;
  const angles = dimensions.map((_, index) => (-Math.PI / 2) + index * (Math.PI * 2 / dimensions.length));
  const point = (index: number, scale: number) => ({
    x: cx + Math.cos(angles[index]) * radius * scale,
    y: cy + Math.sin(angles[index]) * radius * scale,
  });
  const polygon = useMemo(() => (counts ?? dimensions.map(() => 0)).map((count, index) => {
    const p = point(index, count / max);
    return `${p.x},${p.y}`;
  }).join(' '), [counts, max]);
  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <section id="focus-map" className="w-full overflow-hidden bg-[#eeefe7] px-6 py-20 sm:px-10 lg:px-[8vw]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65 }}>
          <p className="mb-4 font-sans text-[10px] uppercase tracking-[.23em] text-primary">A map of what I explore</p>
          <h2 className="max-w-xl text-4xl leading-[1.08] sm:text-6xl">Curiosity, across <span className="italic text-primary">disciplines.</span></h2>
          <p className="mt-5 max-w-lg text-sm leading-8 text-muted">A living snapshot of the public projects in my GitHub portfolio, grouped by their primary focus. Select a point to inspect the count behind each area.</p>
          <p className="mt-7 border-l border-[#a78b5b] pl-4 font-sans text-[9px] uppercase leading-6 tracking-[.15em] text-muted">Repository distribution · Not a proficiency or self-rating chart</p>
          <div className="mt-8 grid grid-cols-2 gap-x-7 gap-y-4">
            {dimensions.map((item, index) => (
              <button key={item.key} onClick={() => setActive(active === index ? null : index)} className={`group flex items-center gap-3 text-left font-sans text-[10px] uppercase tracking-[.1em] transition-colors ${active === index ? 'text-primary' : 'text-muted hover:text-primary'}`}>
                <span className="h-2 w-2 rounded-full bg-[#365a45] ring-4 ring-[#365a45]/10 transition-transform group-hover:scale-125"/>
                <span>{item.label}</span>
                <span className="ml-auto tabular-nums text-primary">{counts ? counts[index] : '—'}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .75 }} className="relative mx-auto w-full max-w-[620px]">
          <div className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(211,222,207,.75),rgba(211,222,207,0)_70%)]"/>
          <svg viewBox="0 0 500 430" role="img" aria-label="Radar chart showing the number of public GitHub projects in six areas" className="relative w-full overflow-visible">
            {rings.map((ring, index) => <polygon key={ring} points={angles.map((_, i) => { const p = point(i, ring); return `${p.x},${p.y}`; }).join(' ')} fill="none" stroke="#9ca99a" strokeWidth="1" strokeDasharray="2.5 4" opacity={index === 3 ? .8 : .65}/>)}
            {angles.map((_, index) => { const p = point(index, 1); return <line key={index} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#aeb7a8" strokeWidth="1" strokeDasharray="2 4"/>; })}
            <motion.polygon points={polygon} fill="#42664f" fillOpacity=".16" stroke="#294b3b" strokeWidth="2" strokeLinejoin="round" initial={{ opacity: 0, scale: .7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .8, ease: 'easeOut' }} style={{ transformOrigin: '250px 210px' }}/>
            {angles.map((_, index) => {
              const p = point(index, (counts?.[index] ?? 0) / max);
              const label = point(index, 1.22);
              return <g key={index} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(index)} tabIndex={0} role="button" aria-label={`${dimensions[index].label}: ${counts?.[index] ?? 'loading'} repositories`} className="cursor-pointer outline-none">
                <circle cx={p.x} cy={p.y} r={active === index ? 7 : 4.5} fill="#294b3b" stroke="#f5f2e9" strokeWidth="2" className="transition-all duration-200"/>
                <circle cx={p.x} cy={p.y} r="15" fill="transparent"/>
                <text x={label.x} y={label.y} textAnchor={Math.cos(angles[index]) > .35 ? 'start' : Math.cos(angles[index]) < -.35 ? 'end' : 'middle'} dominantBaseline="middle" fill={active === index ? '#294b3b' : '#686f64'} fontSize="10" fontFamily="Arial, sans-serif" letterSpacing=".3">{dimensions[index].label}</text>
              </g>;
            })}
            <circle cx={cx} cy={cy} r="3" fill="#a78b5b"/>
          </svg>
          <div className="absolute bottom-2 left-1/2 min-w-[180px] -translate-x-1/2 border border-[#d1d7ca] bg-[#f7f6ef]/95 px-5 py-3 text-center shadow-[0_8px_30px_rgba(41,75,59,.06)] backdrop-blur-sm">
            <p className="font-sans text-[8px] uppercase tracking-[.2em] text-muted">{active === null ? 'Public portfolio projects' : dimensions[active].label}</p>
            <p className="mt-1 text-2xl text-primary">{counts ? (active === null ? total : counts[active]) : '—'}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
