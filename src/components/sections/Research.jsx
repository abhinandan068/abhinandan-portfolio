import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { research } from '../../data/research'
import SectionHeading from '../ui/SectionHeading'
import Badge from '../ui/Badge'

export default function Research() {
  return (
    <section id="research" className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Research"
          title="Applied ML research"
          subtitle="Ongoing work applying machine learning to real-world clinical and disaster-response data."
        />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-10">
            {research.map((paper, i) => (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-bg" />

                <div className="glass rounded-2xl p-6">
                  <div className="flex items-start gap-3 mb-2">
                    <FileText className="text-primary shrink-0 mt-1" size={18} />
                    <h3 className="font-display font-semibold text-text text-lg">
                      {paper.title}
                    </h3>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed mb-4 ml-[30px]">
                    {paper.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 ml-[30px]">
                    <Badge tone="secondary">{paper.venue}</Badge>
                    <Badge tone={paper.status === 'Presented' ? 'accent' : 'muted'}>
                      {paper.status}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
