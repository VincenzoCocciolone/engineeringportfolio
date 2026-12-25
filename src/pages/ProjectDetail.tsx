import { ArrowLeft, ArrowRight, Wrench } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import Reveal from '@/components/Reveal';

export default function ProjectDetail({ project, onNavigate }: { project: Project; onNavigate: (path: string) => void }) {
  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="max-w-4xl mx-auto px-6 py-12 sm:py-16">
      <Reveal>
        <button
          onClick={() => onNavigate('/projects')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-500 hover:text-copper-600 transition-colors"
        >
          <ArrowLeft size={16} />
          All projects
        </button>
      </Reveal>

      <Reveal delay={60}>
        <header className="mt-8">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">
            {project.context} — {project.year}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-ink-900 tracking-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-ink-500 leading-relaxed max-w-2xl">{project.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink-900/15 bg-white px-3 py-1 text-xs font-medium text-ink-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>
      </Reveal>

      <Reveal delay={120}>
        <figure className="mt-10">
          <div className="relative rounded-xl overflow-hidden border border-ink-900/10">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-ink-400">
            <Wrench size={11} />
            {project.imageNote}
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-12 space-y-10">
        <Reveal>
          <section className="rounded-xl border border-ink-900/10 bg-white p-7 sm:p-9">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">Problem</p>
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-4">The challenge</h2>
            <p className="leading-relaxed text-ink-600">{project.problem}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-xl border border-ink-900/10 bg-white p-7 sm:p-9">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">Approach</p>
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-5">How I built it</h2>
            <ol className="space-y-4">
              {project.approach.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-ink-900 font-mono text-xs text-copper-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="leading-relaxed text-ink-600 pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-xl border border-ink-900/10 bg-white p-7 sm:p-9">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">Outcome</p>
            <h2 className="font-display text-xl font-semibold text-ink-900 mb-5">What came of it</h2>
            <ul className="space-y-3.5">
              {project.outcome.map((point, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-ink-600">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-xl border border-ink-900/10 bg-paper-100 p-7 sm:p-9">
            <h2 className="font-display text-lg font-semibold text-ink-900 mb-5">Technical details</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.stack.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink-400 mb-3">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-white border border-ink-900/10 px-2.5 py-1 font-mono text-xs text-ink-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <Reveal>
        <button
          onClick={() => onNavigate(`/projects/${next.id}`)}
          className="group mt-14 w-full rounded-xl border border-ink-900/10 bg-white p-6 sm:p-8 text-left hover:border-copper-300 hover:shadow-[0_8px_30px_rgba(18,21,26,0.07)] transition-all duration-300"
        >
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-ink-400 mb-2">Next project</p>
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-xl font-semibold text-ink-900 group-hover:text-copper-600 transition-colors">
              {next.title}
            </span>
            <ArrowRight size={20} className="text-copper-500 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </button>
      </Reveal>
    </article>
  );
}

