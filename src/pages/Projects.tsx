import { ArrowRight, Wrench } from 'lucide-react';
import { projects } from '@/data/projects';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

export default function Projects({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          index="02"
          kicker="Projects"
          title="Things I've designed, wired, and programmed"
        />
      </Reveal>
      <Reveal delay={60}>
        <p className="max-w-2xl text-ink-500 leading-relaxed -mt-4 mb-12">
          Each project is documented as a case study — the problem, the engineering approach, and the
          outcome, including what didn't work along the way.
        </p>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 70}>
            <button
              onClick={() => onNavigate(`/projects/${project.id}`)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-ink-900/10 bg-white text-left hover:border-copper-300 hover:shadow-[0_12px_40px_rgba(18,21,26,0.09)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[16/9] overflow-hidden shrink-0">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-ink-900/85 backdrop-blur px-3 py-1 font-mono text-[11px] text-paper-50">
                  {project.year}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-paper-50/90 backdrop-blur px-3 py-1 font-mono text-[11px] text-ink-700">
                  {project.context}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl font-semibold text-ink-900 group-hover:text-copper-600 transition-colors duration-200">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{project.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink-900/10 bg-paper-100 px-2.5 py-0.5 font-mono text-[11px] text-ink-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-600">
                  Read case study
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal delay={100}>
        <p className="mt-14 flex items-center gap-2 rounded-xl border border-dashed border-ink-900/15 bg-paper-100 p-5 text-sm text-ink-500">
          <Wrench size={15} className="shrink-0 text-copper-500" />
          Project photos are from my uploaded build documentation.
        </p>
      </Reveal>
    </div>
  );
}
