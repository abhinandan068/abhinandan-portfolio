import { GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { education } from '../../data/education'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import Card from '../ui/Card'

export default function About() {
  const edu = education[0]

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading eyebrow="About Me" title="Building at the intersection of AI, AR, and backend systems" />

        <div className="grid md:grid-cols-[1.4fr,1fr] gap-10 items-start">
          <ScrollReveal direction="left">
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              {profile.aboutRewrite}
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <Card className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <GraduationCap className="text-primary shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-text font-medium text-sm">{edu.degree}</p>
                  <p className="text-text-muted text-sm">{edu.institution}</p>
                  <p className="text-text-muted text-xs mt-1">
                    {edu.duration} · CGPA {edu.cgpa}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-0.5" size={20} />
                <p className="text-text-muted text-sm">{profile.location}</p>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
