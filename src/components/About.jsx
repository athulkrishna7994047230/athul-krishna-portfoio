import { portfolioData } from '@/data/portfolio';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
            01 / About
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
            Hardware-first engineering
          </h3>
        </div>

        <div className="lg:col-span-8 space-y-8">
          <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {about.summary}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50"
              >
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{item.label}</div>
                <div className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
