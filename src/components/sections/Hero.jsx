import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Eye, Download, ArrowRight, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import profileImage from '../../assets/images/Abhinandan.png'
import Button from '../ui/Button'
import HeroBackground from './HeroBackground'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16"
    >
      <HeroBackground />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 w-full grid md:grid-cols-[1.2fr,0.8fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-text-muted mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Open to opportunities
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.1] text-text mb-4">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>

          <div className="font-display text-xl sm:text-2xl md:text-3xl font-medium text-text-muted mb-6 h-10">
            <TypeAnimation
              sequence={profile.titles}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-gradient"
            />
          </div>

          <p className="text-text-muted text-base sm:text-lg max-w-xl mb-8 leading-relaxed">
            {profile.resumeSummary}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Button
              as="a"
              href={profile.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={Eye}
              variant="primary"
            >
              View Resume
            </Button>
            <Button
              as="a"
              href={profile.resumeFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={Download}
              iconPosition="left"
              variant="ghost"
              aria-label="Download Resume"
              title="Download Resume"
            />
            <Button
              variant="outline"
              icon={ArrowRight}
              onClick={() => scrollTo('projects')}
            >
              View Projects
            </Button>
            <Button
              variant="ghost"
              icon={Mail}
              onClick={() => scrollTo('contact')}
            >
              Contact Me
            </Button>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-text-muted hover:text-primary transition-colors"
            >
              <FaGithub size={22} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted hover:text-primary transition-colors"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 animate-float">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary opacity-20 blur-2xl" />
            <div className="relative w-full h-full rounded-full glass flex items-center justify-center overflow-hidden border border-black/10 dark:border-white/10">
              <img
                src={profileImage}
                alt={profile.name}
                width={288}
                height={288}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
