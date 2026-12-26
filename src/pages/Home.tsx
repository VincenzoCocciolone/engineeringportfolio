import { ArrowRight, Bot, CircuitBoard, Cpu, Github, Handshake, Linkedin, Mail, PlugZap } from 'lucide-react';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import Reveal from '@/components/Reveal';

export default function Home({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink-900 text-paper-50 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
        <div
          className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-copper-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
          <div className="animate-fade-up flex items-center gap-2 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-60 animate-pulse-dot" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
            </span>
            <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-teal-400">
              Open to internships & research
            </p>
          </div>

          <h1
            className="animate-fade-up font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.1] max-w-3xl"
            style={{ animationDelay: '100ms' }}
          >
            {profile.heroTitle}
            <span className="block text-copper-300 mt-2">{profile.heroTitleLine2}</span>
            <span className="block text-copper-300 mt-2">{profile.heroSubtitle}</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ink-400"
            style={{ animationDelay: '200ms' }}
          >
            {profile.heroIntro}
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '300ms' }}
          >
            <button
              onClick={() => onNavigate('/projects')}
              className="group inline-flex items-center gap-2 rounded-md bg-copper-500 px-6 py-3 text-sm font-semibold text-paper-50 hover:bg-copper-400 transition-colors duration-200"
            >
              View my projects
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-md border border-ink-700 px-6 py-3 text-sm font-semibold text-paper-50 hover:bg-ink-800 hover:border-ink-600 transition-colors duration-200"
            >
              Get in touch
            </button>
            <div className="flex items-center gap-1 sm:ml-2">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="p-2.5 rounded-md text-ink-400 hover:text-paper-50 hover:bg-ink-800 transition-colors"
                >
                  <Github size={18} />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2.5 rounded-md text-ink-400 hover:text-paper-50 hover:bg-ink-800 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
              )}
              {profile.handshake && (
                <a
                  href={profile.handshake}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Handshake profile"
                  className="p-2.5 rounded-md text-ink-400 hover:text-paper-50 hover:bg-ink-800 transition-colors"
                >
                  <Handshake size={18} />
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="p-2.5 rounded-md text-ink-400 hover:text-paper-50 hover:bg-ink-800 transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative border-t border-ink-800/80">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between font-mono text-[11px] sm:text-xs text-ink-500 tracking-wider">
            <span>{profile.school}</span>
            <span className="hidden sm:inline">{profile.location}</span>
            <span>{profile.graduation}</span>
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">What I do</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight max-w-xl">
            Engineering interests, grounded in hands-on builds
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Cpu,
              title: 'Embedded Systems',
              text: 'Firmware and real-time control on microcontroller-class hardware, where every byte and cycle counts.',
            },
            {
              icon: CircuitBoard,
              title: 'Circuit Design',
              text: 'Analog and digital design from schematic through prototype, validated with bench measurements.',
            },
            {
              icon: PlugZap,
              title: 'Power Systems',
              text: 'Energy conversion and distribution fundamentals, explored through builds like solar tracking hardware.',
            },
            {
              icon: Bot,
              title: 'Robotics',
              text: 'Sensor fusion and closed-loop control that turn noisy signals into deliberate, repeatable motion.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="group h-full rounded-xl border border-ink-900/10 bg-white p-6 hover:border-copper-300 hover:shadow-[0_8px_30px_rgba(18,21,26,0.06)] transition-all duration-300">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink-900 text-copper-300 mb-5 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <item.icon size={18} />
                </span>
                <h3 className="font-display font-semibold text-ink-900 mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-500">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-paper-100 border-y border-ink-900/5">
        <div className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-12">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">Selected work</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
                  Featured projects
                </h2>
              </div>
              <button
                onClick={() => onNavigate('/projects')}
                className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-copper-600 transition-colors"
              >
                All projects
                <ArrowRight size={16} />
              </button>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={i * 80}>
                <button
                  onClick={() => onNavigate(`/projects/${project.id}`)}
                  className="group w-full text-left rounded-xl overflow-hidden border border-ink-900/10 bg-white hover:shadow-[0_12px_40px_rgba(18,21,26,0.1)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-ink-900/85 backdrop-blur px-3 py-1 font-mono text-[11px] text-paper-50">
                      {project.year}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-ink-900 group-hover:text-copper-600 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500 line-clamp-2">{project.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-600">
                      View project details
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 sm:hidden">
            <button
              onClick={() => onNavigate('/projects')}
              className="w-full inline-flex justify-center items-center gap-2 rounded-md border border-ink-900/15 px-6 py-3 text-sm font-semibold text-ink-700"
            >
              All projects
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
