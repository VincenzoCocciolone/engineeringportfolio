import { GraduationCap, MapPin, Wrench, Briefcase } from 'lucide-react';
import { profile, experience, education } from '@/data/profile';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
      <Reveal>
        <SectionHeading index="01" kicker="About" title="Engineer in training, builder by habit" />
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* Bio */}
        <div>
          <Reveal delay={80}>
            <div className="space-y-5 max-w-2xl">
              {profile.aboutBio.map((paragraph, i) => (
                <p
                  key={i}
                  className={`leading-relaxed ${
                    i === 0 ? 'text-lg sm:text-xl text-ink-800 font-medium' : 'text-ink-600'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Experience */}
          <Reveal delay={140} className="mt-14">
            <div className="flex items-center gap-2.5 mb-6">
              <Briefcase size={18} className="text-copper-500" />
              <h3 className="font-display text-xl font-semibold text-ink-900">Experience & Activities</h3>
            </div>
            <ol className="relative border-l border-ink-900/15 ml-2 space-y-10">
              {experience.map((item) => (
                <li key={item.role} className="ml-6">
                  <span
                    className="absolute -left-[6px] mt-1.5 h-3 w-3 rounded-full border-2 border-paper-50 bg-copper-500"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display font-semibold text-ink-900">{item.role}</h4>
                    <span className="font-mono text-xs text-ink-400">{item.period}</span>
                  </div>
                  <p className="text-sm text-copper-600 font-medium mt-0.5">{item.org}</p>
                  <ul className="mt-3 space-y-1.5">
                    {item.points.map((point, i) => (
                      <li key={i} className="text-sm leading-relaxed text-ink-500 flex gap-2.5">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-copper-400" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <Reveal delay={100}>
            <div className="rounded-xl border border-ink-900/10 bg-white p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <GraduationCap size={18} className="text-copper-500" />
                <h3 className="font-display font-semibold text-ink-900">Education</h3>
              </div>
              <div className="space-y-6">
                {education.map((item) => (
                  <div key={item.school}>
                    <p className="font-display font-medium text-ink-900">{item.school}</p>
                    <p className="text-sm text-ink-600 mt-0.5">{item.degree}</p>
                    <p className="font-mono text-xs text-ink-400 mt-1">{item.period}</p>
                    <ul className="mt-3 space-y-1.5">
                      {item.details.map((detail) => (
                        <li key={detail} className="text-sm leading-relaxed text-ink-500 flex gap-2.5">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-copper-400" aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="rounded-xl border border-ink-900/10 bg-white p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <MapPin size={18} className="text-copper-500" />
                <h3 className="font-display font-semibold text-ink-900">Location</h3>
              </div>
              <p className="text-sm text-ink-600">{profile.location}</p>
              <p className="text-sm text-ink-500 mt-1">Open to opportunities in the Bay Area and beyond.</p>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="relative overflow-hidden rounded-xl bg-ink-900 text-paper-50 p-6">
              <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center gap-2.5 mb-4">
                  <Wrench size={18} className="text-copper-300" />
                  <h3 className="font-display font-semibold">Currently</h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-400">
                  Building embedded projects, strengthening my circuit design fundamentals, and looking for
                  internships and research opportunities.
                </p>
                <a
                  href="/contact"
                  className="mt-5 inline-flex items-center rounded-md bg-copper-500 px-4 py-2 text-sm font-semibold text-paper-50 hover:bg-copper-400 transition-colors"
                >
                  Reach out
                </a>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
