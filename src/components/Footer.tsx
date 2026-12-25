import { Github, Linkedin, Mail, Zap } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-400">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-ink-800 text-copper-300">
              <Zap size={15} strokeWidth={2.2} />
            </span>
            <div>
              <p className="font-display font-medium text-paper-50 text-sm">{profile.name}</p>
              <p className="text-xs">{profile.title} — {profile.school}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-md hover:bg-ink-800 hover:text-paper-50 transition-colors"
              >
                <Linkedin size={18} />
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-md hover:bg-ink-800 hover:text-paper-50 transition-colors"
              >
                <Github size={18} />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="p-2 rounded-md hover:bg-ink-800 hover:text-paper-50 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-ink-800 flex flex-col sm:flex-row justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono">Designed & built with care</p>
        </div>
      </div>
    </footer>
  );
}
