import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useActiveSection } from '../../hooks/useActiveSection'
import MobileMenu from './MobileMenu'
import ThemeToggle from '../ui/ThemeToggle'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const scrolled = useScrollSpy(20)
  const activeId = useActiveSection(NAV_LINKS.map((l) => l.id))
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass shadow-card' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => handleNavClick('hero')}
            className="font-display font-semibold text-lg text-text tracking-tight"
          >
            Abhinandan<span className="text-primary">.</span>
          </button>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    activeId === link.id ? 'text-text' : 'text-text-muted hover:text-text'
                  }`}
                >
                  {link.label}
                  {activeId === link.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:opacity-90 transition-opacity"
            >
              Let's Talk
            </button>
          </div>

          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden text-text"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        links={NAV_LINKS}
        activeId={activeId}
        onNavigate={handleNavClick}
      />
    </>
  )
}
