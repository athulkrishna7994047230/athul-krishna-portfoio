import { Cpu } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="mb-12">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
          02 / Featured Work
        </h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Projects & Hardware Builds
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 hover:border-emerald-500/50 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  {project.category}
                </span>
                <Cpu className="w-4 h-4 text-zinc-400" />
              </div>

              <h4 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {project.title}
              </h4>

              <dl className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                <div>
                  <dt className="inline font-semibold text-zinc-800 dark:text-zinc-200">Problem: </dt>
                  <dd className="inline">{project.problem}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-zinc-800 dark:text-zinc-200">Solution: </dt>
                  <dd className="inline">{project.solution}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-zinc-800 dark:text-zinc-200">Contribution: </dt>
                  <dd className="inline">{project.contribution}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-zinc-800 dark:text-zinc-200">Outcome: </dt>
                  <dd className="inline">{project.outcome}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
