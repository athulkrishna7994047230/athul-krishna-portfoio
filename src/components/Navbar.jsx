'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Cpu } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Navbar() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2 font-mono font-semibold text-sm tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <Cpu className="w-4 h-4 text-emerald-500" />
          <span>{portfolioData.personal.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setDark(!dark)}
          aria-label="Toggle theme"
          className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50 transition-colors"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </nav>
    </header>
  );
}
