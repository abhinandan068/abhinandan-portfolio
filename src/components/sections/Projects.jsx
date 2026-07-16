import { projects } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../project/ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="AI, AR, and full-stack projects — each one built to explore a different part of the stack, from response systems to spatial UI to booking logic."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
