import { portfolioData } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="mb-12">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
          03 / Experience
        </h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Internships, Industry & Leadership
        </h3>
      </div>

      <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-2 space-y-10">
        {portfolioData.experience.map((item) => (
          <div key={`${item.role}-${item.organization}`} className="relative pl-8">
            <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-zinc-950" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {item.role}
              </h4>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {item.period}
              </span>
            </div>
            <div className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              {item.organization} · {item.location}
            </div>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
