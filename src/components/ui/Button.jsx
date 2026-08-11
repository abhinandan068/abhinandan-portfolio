import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:shadow-[0_0_50px_rgba(139,92,246,0.35)]',
  outline:
    'border border-black/15 dark:border-white/15 text-text hover:border-primary/60 hover:bg-black/5 dark:hover:bg-white/5',
  ghost: 'text-text-muted hover:text-text',
}

export default function Button({
  as = 'button',
  href,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'right',
  children,
  className = '',
  ...props
}) {
  const Component = as === 'a' ? motion.a : motion.button
  const base =
    'inline-flex items-center gap-2 px-6 py-3 rounded-full font-body font-medium text-sm transition-all duration-300'

  return (
    <Component
      href={as === 'a' ? href : undefined}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={18} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={18} />}
    </Component>
  )
}
