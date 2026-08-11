import { AnimatePresence, motion } from 'framer-motion'
import ThemeToggle from '../ui/ThemeToggle'

export default function MobileMenu({ open, links, activeId, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="md:hidden fixed top-16 inset-x-0 z-40 glass overflow-hidden"
        >
          <ul className="flex flex-col px-6 py-4 gap-1">
            {links.map((link, i) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  onClick={() => onNavigate(link.id)}
                  className={`w-full text-left py-3 text-base font-medium border-b border-black/5 dark:border-white/5 transition-colors ${
                    activeId === link.id ? 'text-primary' : 'text-text-muted'
                  }`}
                >
                  {link.label}
                </button>
              </motion.li>
            ))}
          </ul>

          {/* Theme toggle row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: links.length * 0.05 + 0.05 }}
            className="flex items-center justify-between px-6 py-4 border-t border-black/5 dark:border-white/5"
          >
            <span className="text-sm font-medium text-text-muted">
              Switch theme
            </span>
            <ThemeToggle />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
