import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { profile } from '../../data/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-black/10 dark:border-white/5 bg-bg">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display text-lg font-semibold text-text">
          Abhinandan<span className="text-primary">.</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-text-muted hover:text-primary transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-text-muted hover:text-primary transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-text-muted hover:text-primary transition-colors"
          >
            <FaEnvelope size={20} />
          </a>
        </div>

        <p className="text-sm text-text-muted">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
