import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          index="03"
          kicker="Skills"
          title="Tools I work with"
        />
      </Reveal>
      <Reveal delay={60}>
        <p className="max-w-2xl text-ink-500 leading-relaxed -mt-4 mb-12">
          A snapshot of my current toolkit from coursework and projects.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={i * 70}>
            <section className="h-full rounded-xl border border-ink-900/10 bg-white p-7 hover:border-copper-300 transition-colors duration-300">
              <div className="mb-6">
                <h2 className="font-display text-lg font-semibold text-ink-900">{group.title}</h2>
                <p className="mt-1 text-sm text-ink-500">{group.description}</p>
              </div>
              <ul className="space-y-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between gap-4 rounded-lg border border-ink-900/5 bg-paper-50 px-4 py-2.5 hover:border-ink-900/15 transition-colors duration-200"
                  >
                    <span className="text-sm font-medium text-ink-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-12 rounded-xl bg-ink-900 p-7 sm:p-9 relative overflow-hidden">
          <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-paper-50">
                Want the full detail?
              </h2>
              <p className="mt-1 text-sm text-ink-400">
                I'm happy to walk through any of these in depth — or send my résumé on request.
              </p>
            </div>
            <a
              href="/contact"
              className="shrink-0 inline-flex justify-center items-center rounded-md bg-copper-500 px-6 py-3 text-sm font-semibold text-paper-50 hover:bg-copper-400 transition-colors"
            >
              Contact me
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
