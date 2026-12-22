'use client';

import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Highlights' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-border bg-[#f5f2e9]/95 shadow-soft backdrop-blur-xl' : 'bg-[#f5f2e9]/85 backdrop-blur-md'}`}>
      <div className="mx-auto flex w-full items-center justify-between gap-4 px-6 py-3 sm:px-10 lg:px-[5vw]">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary bg-primary text-xs font-semibold tracking-wide text-white">SD</div>
          <div className="hidden flex-col leading-tight sm:flex"><span className="text-sm font-semibold text-text">Shridipa Dhar</span><span className="font-sans text-[9px] uppercase tracking-[.16em] text-muted">AI Research Engineer</span></div>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map(link => <a key={link.href} href={link.href} className="font-sans text-[10px] uppercase tracking-[.13em] text-muted transition-colors hover:text-primary">{link.label}</a>)}
        </nav>
        <div className="hidden md:block"><a href="#resume" className="btn-primary !px-5 !py-2.5"><FileText size={14}/> Résumé</a></div>
        <button className="inline-flex items-center rounded-full border border-border bg-white p-3 text-text md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">{isOpen ? <X size={19}/> : <Menu size={19}/>}</button>
      </div>
      {isOpen && <div className="border-t border-border bg-[#f5f2e9] px-4 pb-5 sm:px-6 md:hidden"><div className="mt-3 flex flex-col gap-2">{navLinks.map(link => <a key={link.href} href={link.href} className="rounded-xl px-4 py-3 font-sans text-xs uppercase tracking-wider text-text hover:bg-sage" onClick={() => setIsOpen(false)}>{link.label}</a>)}</div><a href="#resume" className="btn-primary mt-3 flex justify-center"><FileText size={15}/> Résumé</a></div>}
    </header>
  );
}
