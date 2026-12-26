import { useState, type FormEvent } from 'react';
import { CheckCircle2, Github, Handshake, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '@/data/profile';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      // Placeholder submission — wire this to your preferred form backend later.
      await new Promise((resolve) => setTimeout(resolve, 900));
      if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
        throw new Error('Missing fields');
      }
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const fieldClass =
    'w-full rounded-lg border border-ink-900/15 bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-400 focus:border-copper-500 focus:outline-none focus:ring-2 focus:ring-copper-500/25 transition-colors duration-200';

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
      <Reveal>
        <SectionHeading index="04" kicker="Contact" title="Let's start a conversation" />
      </Reveal>
      <Reveal delay={60}>
        <p className="max-w-2xl text-ink-500 leading-relaxed -mt-4 mb-12">
          Whether it's an internship opportunity, a research position, a project question, or just
          talk about embedded systems — my inbox is open.
        </p>
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <Reveal delay={80}>
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-ink-900/10 bg-white p-7 sm:p-9"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-700">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-700">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What would you like to talk about?"
                className={`${fieldClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-ink-900 px-7 py-3 text-sm font-semibold text-paper-50 hover:bg-ink-700 disabled:opacity-60 transition-colors duration-200"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <Send size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {status === 'sent' && (
              <p role="status" className="mt-4 flex items-center gap-2 text-sm font-medium text-teal-600">
                <CheckCircle2 size={16} />
                Thanks for reaching out — I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="mt-4 text-sm font-medium text-error-500">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>
        </Reveal>

        <aside className="space-y-4">
          <Reveal delay={120}>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-white p-5 hover:border-copper-300 hover:shadow-[0_8px_30px_rgba(18,21,26,0.06)] transition-all duration-300"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-copper-300">
                <Mail size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink-900">Email</p>
                <p className="truncate text-sm text-ink-500">{profile.email}</p>
              </div>
            </a>
          </Reveal>

          {profile.linkedin && (
            <Reveal delay={160}>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-white p-5 hover:border-copper-300 hover:shadow-[0_8px_30px_rgba(18,21,26,0.06)] transition-all duration-300"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-copper-300">
                  <Linkedin size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">LinkedIn</p>
                  <p className="text-sm text-ink-500">Connect with me on LinkedIn</p>
                </div>
              </a>
            </Reveal>
          )}

          {profile.handshake && (
            <Reveal delay={180}>
              <a
                href={profile.handshake}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-white p-5 hover:border-copper-300 hover:shadow-[0_8px_30px_rgba(18,21,26,0.06)] transition-all duration-300"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-copper-300">
                  <Handshake size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">Handshake</p>
                  <p className="text-sm text-ink-500">Connect with me on Handshake</p>
                </div>
              </a>
            </Reveal>
          )}

          {profile.github && (
            <Reveal delay={200}>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-white p-5 hover:border-copper-300 hover:shadow-[0_8px_30px_rgba(18,21,26,0.06)] transition-all duration-300"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-copper-300">
                  <Github size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">GitHub</p>
                  <p className="text-sm text-ink-500">See my code and projects</p>
                </div>
              </a>
            </Reveal>
          )}

          <Reveal delay={240}>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-paper-100 p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-ink-900/10 text-ink-600">
                <MapPin size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink-900">{profile.location}</p>
                <a href={`tel:${profile.phone}`} className="block text-sm text-ink-500 hover:text-copper-600 transition-colors">
                  {profile.phone}
                </a>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-medium text-copper-600 hover:text-copper-500 transition-colors">
                  {profile.resumeNote}
                </a>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
