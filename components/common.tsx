'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionProps { children: ReactNode; className?: string; delay?: number; }
export function Section({ children, className = '', delay = 0 }: SectionProps) {
  return <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .6, delay }} className={className}>{children}</motion.section>;
}

interface SectionTitleProps { title: string; subtitle?: string; }
export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return <div className="section-heading mb-12 max-w-4xl"><span className="mb-4 block font-sans text-[9px] uppercase tracking-[.23em] text-primary">Field notes / Selected work</span><h2 className="text-4xl font-normal text-text sm:text-6xl">{title}</h2>{subtitle && <p className="mt-4 max-w-2xl text-base leading-8 text-muted sm:text-lg">{subtitle}</p>}</div>;
}
export function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass border-border bg-surface ${className}`}>{children}</div>;
}
export function Footer() {
  return <footer className="site-footer w-full border-t border-border px-6 py-10 sm:px-10 lg:px-[8vw]"><div className="mx-auto flex max-w-[1600px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-2xl italic text-primary">Shridipa Dhar.</p><p className="font-sans text-[9px] uppercase tracking-[.16em] text-muted">Built with curiosity · © 2026 Shridipa Dhar</p><a href="#home" className="font-sans text-[9px] uppercase tracking-[.16em] text-primary hover:underline">Back to top ↑</a></div></footer>;
}
