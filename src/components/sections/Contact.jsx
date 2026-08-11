import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../../data/profile'
import { validateContactForm } from '../../utils/validateForm'
import SectionHeading from '../ui/SectionHeading'
import ScrollReveal from '../ui/ScrollReveal'
import Card from '../ui/Card'
import Button from '../ui/Button'

const CONTACT_ITEMS = [
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: MapPin, label: 'Location', value: profile.location, href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { isValid, errors: validationErrors } = validateContactForm(form)
    setErrors(validationErrors)
    if (!isValid) return

    // NOTE: No backend is wired up yet. This currently just simulates a
    // successful submission. Connect this to a form service (e.g. Formspree,
    // EmailJS) or your own API endpoint to actually receive messages.
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="py-24 sm:py-32 bg-card/30">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Open to internships, collaborations, and backend/full-stack opportunities. Reach out any time."
        />

        <div className="grid md:grid-cols-[0.9fr,1.1fr] gap-8">
          <ScrollReveal direction="left" className="space-y-5">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
              <Card key={label} hover={false} className="flex items-center gap-4">
                <span className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-text-muted/70">{label}</p>
                  {href ? (
                    <a href={href} className="text-text font-medium hover:text-primary transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-text font-medium">{value}</p>
                  )}
                </div>
              </Card>
            ))}

            <Card hover={false} className="flex items-center gap-4">
              <div className="flex items-center gap-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm font-medium"
                >
                  <FaGithub size={18} /> {profile.githubHandle}
                </a>
                <span className="w-px h-4 bg-black/10 dark:bg-white/10" />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm font-medium"
                >
                  <FaLinkedin size={18} /> {profile.linkedinHandle}
                </a>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <Card hover={false}>
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-text placeholder:text-text-muted/50 focus:border-primary/60 outline-none transition-colors"
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-muted mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-text placeholder:text-text-muted/50 focus:border-primary/60 outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-text placeholder:text-text-muted/50 focus:border-primary/60 outline-none transition-colors resize-none"
                    placeholder="What would you like to talk about?"
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
                </div>

                <Button type="submit" icon={submitted ? CheckCircle2 : Send} variant="primary" className="justify-center">
                  {submitted ? 'Message Sent' : 'Send Message'}
                </Button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-accent text-sm text-center"
                  >
                    Thanks for reaching out! I'll get back to you soon.
                  </motion.p>
                )}
              </form>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
