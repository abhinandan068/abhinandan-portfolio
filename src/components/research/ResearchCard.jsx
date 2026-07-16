import { motion } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import Badge from '../ui/Badge'

export default function ResearchCard({ paper, index, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: 'easeOut' }}
      className="relative"
    >
      <span className="absolute -left-8 sm:-left-10 top-1.5 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-bg" />

      <motion.button
        type="button"
        onClick={() => onOpen(paper)}
        whileHover={{ y: -4, borderColor: 'rgba(59,130,246,0.4)' }}
        whileTap={{ scale: 0.99 }}
        aria-label={`Open details for ${paper.title}`}
        className="glass group w-full rounded-2xl p-6 text-left shadow-card transition duration-300 hover:shadow-glow"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <FileText className="mt-1 shrink-0 text-primary" size={18} />
            <div>
              <h3 className="font-display text-lg font-semibold text-text">
                {paper.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {paper.tagline}
              </p>
            </div>
          </div>
          <ArrowUpRight
            className="mt-1 shrink-0 text-text-muted transition group-hover:text-primary"
            size={18}
            aria-hidden="true"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 pl-[30px]">
          <Badge tone="secondary">{paper.conference}</Badge>
          <Badge tone="muted">{paper.year}</Badge>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary transition group-hover:translate-x-1">
            Click to View Details
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </motion.button>
    </motion.div>
  )
}
