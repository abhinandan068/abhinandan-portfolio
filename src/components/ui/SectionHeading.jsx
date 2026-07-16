import ScrollReveal from './ScrollReveal'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <ScrollReveal>
      <div className={`flex flex-col gap-3 mb-12 ${alignClass}`}>
        {eyebrow && (
          <span className="font-body text-sm tracking-[0.2em] uppercase text-primary font-medium">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-text">
          {title}
        </h2>
        {subtitle && (
          <p className="text-text-muted max-w-2xl text-base sm:text-lg">{subtitle}</p>
        )}
      </div>
    </ScrollReveal>
  )
}
