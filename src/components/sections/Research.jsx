import { lazy, Suspense, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { research } from '../../data/research'
import SectionHeading from '../ui/SectionHeading'
import ResearchCard from '../research/ResearchCard'

const ResearchModal = lazy(() => import('../research/ResearchModal'))

export default function Research() {
  const [selectedPaper, setSelectedPaper] = useState(null)

  return (
    <section id="research" className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Research"
          title="My Research"
          subtitle="Research applying machine learning to real-world clinical and disaster-response data."
        />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-10">
            {research.map((paper, i) => (
              <ResearchCard
                key={paper.id}
                paper={paper}
                index={i}
                onOpen={setSelectedPaper}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedPaper && (
          <Suspense fallback={null}>
            <ResearchModal
              paper={selectedPaper}
              onClose={() => setSelectedPaper(null)}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  )
}
