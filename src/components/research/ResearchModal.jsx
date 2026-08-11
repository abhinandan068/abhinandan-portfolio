import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, X } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import CertificatePreview from './CertificatePreview'

const focusableSelector =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export default function ResearchModal({ paper, onClose }) {
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const conferenceLabel = `${paper.conference} ${paper.year}`

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) return

      const focusableElements = Array.from(
        modalRef.current.querySelectorAll(focusableSelector),
      )

      if (focusableElements.length === 0) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/75 px-4 py-6 backdrop-blur-xl sm:px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.article
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="research-modal-title"
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 18 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="glass max-h-[90vh] w-full max-w-[1060px] overflow-y-auto rounded-3xl p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7 lg:p-8"
      >
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Research Details
            </p>
            <h3
              id="research-modal-title"
              className="font-display text-2xl font-semibold leading-tight text-text sm:text-3xl"
            >
              {paper.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close research details"
            className="rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-2 text-text-muted transition hover:border-primary/40 hover:text-text"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-10">
          <div className="space-y-7">
            <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <InfoItem label="Conference" value={conferenceLabel} />
              <InfoItem label="Year" value={paper.year} />
              <InfoItem label="Status" value={paper.status} />
              <InfoItem label="Type" value="Research" />
            </div>

            <div className="space-y-7">
              <TextSection title="Portfolio Summary" body={paper.summary} />
              <TextSection title="Problem Statement" body={paper.problem} />
              <TextSection title="Solution" body={paper.solution} />
              <ListSection title="Key Highlights" items={paper.highlights} />
              <TagSection title="Technologies Used" items={paper.technologies} />
              <ListSection title="Results" items={paper.results} />
              <ListSection title="Skills Demonstrated" items={paper.skills} />
            </div>
          </div>

          <div className="border-t border-black/10 dark:border-white/10 pt-8">
            <h4 className="mb-4 font-display text-xl font-semibold text-text">
              Certificate
            </h4>
            <CertificatePreview pdf={paper.certificatePdf} title={paper.title} />
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                as="a"
                href={paper.certificatePdf}
                target="_blank"
                rel="noreferrer"
                icon={Eye}
                iconPosition="left"
                className="justify-center"
              >
                View Full Certificate
              </Button>
              <Button
                as="a"
                href={paper.certificatePdf}
                download
                variant="outline"
                icon={Download}
                iconPosition="left"
                className="justify-center"
              >
                Download Certificate
              </Button>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

function InfoItem({ label, value }) {
  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-text-muted">{label}</p>
      <p className="mt-2 font-medium text-text">{value}</p>
    </div>
  )
}

function TextSection({ title, body }) {
  return (
    <section>
      <h4 className="mb-2 font-display text-lg font-semibold text-text">{title}</h4>
      <p className="text-sm leading-relaxed text-text-muted">{body}</p>
    </section>
  )
}

function ListSection({ title, items }) {
  return (
    <section>
      <h4 className="mb-3 font-display text-lg font-semibold text-text">{title}</h4>
      <ul className="space-y-2 text-sm leading-relaxed text-text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function TagSection({ title, items }) {
  return (
    <section>
      <h4 className="mb-3 font-display text-lg font-semibold text-text">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} tone="secondary">
            {item}
          </Badge>
        ))}
      </div>
    </section>
  )
}
