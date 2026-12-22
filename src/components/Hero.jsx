import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative overflow-hidden circuit-grid border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {personal.status}
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 max-w-3xl">
          {personal.name}
        </h1>
        <p className="mt-4 text-lg sm:text-xl font-medium text-emerald-700 dark:text-emerald-400 max-w-2xl">
          {personal.headline}
        </p>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          {personal.tagline}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <MapPin className="w-4 h-4" />
          <span>{personal.location}</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500 text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
