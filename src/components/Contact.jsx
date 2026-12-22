import { Mail, Phone, Linkedin } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Contact() {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-8 sm:p-12 text-center">
        <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
          06 / Contact
        </h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
          Let&apos;s connect
        </h3>
        <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Actively seeking embedded systems, IoT, and hardware engineering internships or roles. Reach out directly via email, phone, or LinkedIn.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            {personal.email}
          </a>
          <a
            href={`tel:${personal.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500 text-sm font-medium transition-colors"
          >
            <Phone className="w-4 h-4" />
            {personal.phone}
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-emerald-500 text-sm font-medium transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>
      </div>

      <footer className="mt-12 text-center text-xs font-mono text-zinc-500 dark:text-zinc-500">
        © {new Date().getFullYear()} {personal.name}. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </section>
  );
}
