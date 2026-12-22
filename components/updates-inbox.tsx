'use client';

import { useEffect, useState } from 'react';
import { Bell, Check, CirclePlus, Clock3, Linkedin, X } from 'lucide-react';

type Suggestion = { id: string; title: string; kind: string; organisation: string; details: string; source: string; status: 'pending' | 'approved' | 'dismissed'; createdAt: string };
const KEY = 'shridipa-portfolio-approval-inbox-v1';

export function UpdatesInbox() {
  const [items, setItems] = useState<Suggestion[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', kind: 'Achievement', organisation: '', details: '', source: '' });
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { setItems([]); } setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(items)); }, [items, ready]);
  const pending = items.filter(i => i.status === 'pending').length;
  function add(e: React.FormEvent) { e.preventDefault(); if (!form.title.trim()) return; setItems(old => [{ ...form, id: crypto.randomUUID(), status: 'pending', createdAt: new Date().toISOString() }, ...old]); setForm({ title: '', kind: 'Achievement', organisation: '', details: '', source: '' }); }
  function update(id: string, status: Suggestion['status']) { setItems(old => old.map(i => i.id === id ? { ...i, status } : i)); }

  return <section id="updates" className="rounded-3xl border border-border bg-[#eeece2] p-6 sm:p-9">
    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
      <div><p className="mb-3 flex items-center gap-2 font-sans text-[10px] uppercase tracking-[.22em] text-primary"><Bell size={13}/> Portfolio control room</p><h3 className="text-3xl">Updates, with your approval.</h3><p className="mt-3 max-w-xl text-sm leading-7 text-muted">A private review queue for new roles, awards, publications and milestones. Nothing is published automatically.</p></div>
      <button onClick={() => setOpen(v => !v)} className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-4 py-3 font-sans text-xs text-white hover:bg-forest-deep"><CirclePlus size={15}/> Add an update</button>
    </div>
    {open && <form onSubmit={add} className="mt-7 grid gap-3 rounded-2xl border border-border bg-white p-5 sm:grid-cols-2">
      <label className="text-xs text-muted">Headline<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Selected as Research Fellow" className="mt-2 w-full rounded-xl border border-border bg-paper p-3 text-sm text-text outline-none focus:border-primary"/></label>
      <label className="text-xs text-muted">Type<select value={form.kind} onChange={e=>setForm({...form,kind:e.target.value})} className="mt-2 w-full rounded-xl border border-border bg-paper p-3 text-sm text-text"><option>Achievement</option><option>Position</option><option>Publication</option><option>Certification</option><option>Speaking / Leadership</option></select></label>
      <label className="text-xs text-muted">Organisation<input value={form.organisation} onChange={e=>setForm({...form,organisation:e.target.value})} placeholder="Organisation / event" className="mt-2 w-full rounded-xl border border-border bg-paper p-3 text-sm text-text"/></label>
      <label className="text-xs text-muted">Evidence link<input value={form.source} onChange={e=>setForm({...form,source:e.target.value})} placeholder="https://…" className="mt-2 w-full rounded-xl border border-border bg-paper p-3 text-sm text-text"/></label>
      <label className="text-xs text-muted sm:col-span-2">Details<textarea value={form.details} onChange={e=>setForm({...form,details:e.target.value})} rows={3} placeholder="What happened, when, and what should the portfolio say?" className="mt-2 w-full rounded-xl border border-border bg-paper p-3 text-sm text-text"/></label>
      <div className="sm:col-span-2"><button className="rounded-full bg-primary px-5 py-3 font-sans text-xs text-white">Send to review queue</button></div>
    </form>}
    <div className="mt-7 border-t border-border pt-5">
      <div className="mb-4 flex items-center justify-between"><p className="font-sans text-xs uppercase tracking-wider text-muted">Review queue</p><span className="rounded-full bg-white px-3 py-1 font-sans text-xs text-primary">{pending} awaiting review</span></div>
      {!ready ? <p className="text-sm text-muted">Loading your inbox…</p> : items.length === 0 ? <p className="text-sm text-muted">Your inbox is clear. Add a role or achievement to preview the approval flow.</p> : <div className="space-y-3">{items.map(item => <article key={item.id} className="rounded-xl border border-border bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><div className="mb-2 flex flex-wrap items-center gap-2"><span className="font-sans text-[10px] uppercase tracking-wider text-primary">{item.kind}</span><span className="text-xs text-muted">{item.organisation}</span><span className="rounded-full bg-sage px-2 py-1 font-sans text-[10px] text-forest">{item.status}</span></div><h4 className="text-xl">{item.title}</h4>{item.details && <p className="mt-2 text-sm leading-6 text-muted">{item.details}</p>}{item.source && <a href={item.source} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-primary underline">View evidence</a>}</div>
        {item.status === 'pending' && <div className="flex shrink-0 gap-2"><button onClick={()=>update(item.id,'approved')} aria-label="Approve suggestion" className="rounded-full bg-primary p-2 text-white"><Check size={15}/></button><button onClick={()=>update(item.id,'dismissed')} aria-label="Dismiss suggestion" className="rounded-full border border-border p-2 text-muted"><X size={15}/></button></div>}</div>
      </article>)}</div>}
    </div>
    <p className="mt-5 flex items-center gap-2 font-sans text-[10px] leading-5 text-muted"><Clock3 size={12}/> Prototype inbox: saved in this browser only. LinkedIn monitoring and cross-device notifications require an authorised source and a secure backend connection.</p>
  </section>;
}
