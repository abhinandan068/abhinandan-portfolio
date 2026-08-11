import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { ExternalLink, Layers } from 'lucide-react'
import Badge from '../ui/Badge'

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl overflow-hidden shadow-card flex flex-col"
    >
      {/* Project image placeholder */}
      <div className="relative h-44 bg-gradient-to-br from-primary/20 via-secondary/15 to-transparent flex items-center justify-center border-b border-black/5 dark:border-white/5">
        <Layers className="text-text-muted/40" size={40} />
        <span className="absolute bottom-3 right-3 text-[10px] uppercase tracking-wider text-text-muted/60">
          Image placeholder
        </span>
      </div>

      <div className="p-6 flex flex-col gap-4 flex-1">
        <h3 className="font-display text-lg font-semibold text-text">{project.name}</h3>
        <p className="text-text-muted text-sm leading-relaxed">{project.description}</p>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-text-muted/70 mb-2">
            Key Features
          </p>
          <ul className="space-y-1.5">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} tone="primary">
              {tech}
            </Badge>
          ))}
        </div>

        {(project.challenges || project.solution) && (
          <div className="text-sm text-text-muted space-y-1">
            {project.challenges && (
              <p>
                <span className="text-text font-medium">Challenge: </span>
                {project.challenges}
              </p>
            )}
            {project.solution && (
              <p>
                <span className="text-text font-medium">Solution: </span>
                {project.solution}
              </p>
            )}
          </div>
        )}

        {(project.githubUrl || project.liveUrl) && (
          <div className="flex gap-3 pt-2 mt-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary transition-colors"
              >
                <FaGithub size={16} /> Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary transition-colors"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}
