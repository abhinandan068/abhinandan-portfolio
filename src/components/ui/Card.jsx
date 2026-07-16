import { motion } from 'framer-motion'

export default function Card({ children, className = '', hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, borderColor: 'rgba(59,130,246,0.4)' } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`glass rounded-2xl p-6 shadow-card ${className}`}
    >
      {children}
    </motion.div>
  )
}
