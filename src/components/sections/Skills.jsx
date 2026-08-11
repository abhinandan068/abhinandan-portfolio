import { motion } from 'framer-motion'
import { Code2, Globe, Database, Wrench, Cpu, Film } from 'lucide-react'
import { skillCategories } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import Card from '../ui/Card'

const ICONS = {
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
  technologies: Cpu,
  other: Film,
}

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I build with"
          subtitle="A grounded toolkit spanning backend programming, the web stack, databases, and applied AI/AR technologies."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skillCategories.map((cat) => {
            const Icon = ICONS[cat.id] || Code2
            return (
              <motion.div key={cat.id} variants={itemVariants}>
                <Card className="h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Icon size={20} />
                    </span>
                    <h3 className="font-display font-semibold text-text">{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/5 text-text-muted border border-black/10 dark:border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
