import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import SectionHeading from '../ui/SectionHeading'
import Badge from '../ui/Badge'

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-bg" />

                <div className="glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="text-primary shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-display font-semibold text-text">{edu.degree}</h3>
                      <p className="text-text-muted text-sm">{edu.institution}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                    <Badge tone="primary">CGPA {edu.cgpa}</Badge>
                    <span className="text-text-muted text-sm">{edu.duration}</span>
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
