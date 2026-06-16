import { useState, useEffect } from 'react';
import { profile } from '../data/portfolio';

const links = [
  { label: 'About', href: '#about' },
  { label: 'AI Expertise', href: '#ai' },
  { label: 'Automation', href: '#automation' },
  { label: 'AI Agents', href: '#agents' },
  { label: 'AI Tools', href: '#tools' },
  { label: 'Brand Camp', href: '#brandcamp' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#hero" className="font-bold text-lg">
          <span className="gradient-text">{profile.name}</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-slate-500 hover:text-sky-600 text-sm transition-colors font-medium">
              {l.label}
            </a>
          ))}
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2 px-4">
            GitHub
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-slate-500 hover:text-slate-900" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 flex flex-col gap-3 shadow-lg">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-slate-600 hover:text-sky-600 py-1 font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
