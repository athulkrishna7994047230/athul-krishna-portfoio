import { GraduationCap } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Education() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="mb-12">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
          05 / Academics
        </h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Education
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.education.map((edu) => (
          <div
            key={edu.degree}
            className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
                <GraduationCap className="w-4 h-4" />
                <span className="font-mono text-xs">{edu.period}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                {edu.score}
              </span>
            </div>
            <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {edu.degree}
            </h4>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{edu.institution}</p>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{edu.board}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
