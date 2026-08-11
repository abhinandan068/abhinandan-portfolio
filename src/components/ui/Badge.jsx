export default function Badge({ children, tone = 'primary' }) {
  const tones = {
    primary: 'bg-primary/10 text-primary border-primary/30',
    secondary: 'bg-secondary/10 text-secondary border-secondary/30',
    accent: 'bg-accent/10 text-accent border-accent/30',
    muted: 'bg-black/5 dark:bg-white/5 text-text-muted border-black/10 dark:border-white/10',
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
