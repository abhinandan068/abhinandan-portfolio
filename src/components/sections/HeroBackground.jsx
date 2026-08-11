import { motion } from 'framer-motion'

/**
 * Signature element: an ambient "system flow" graph — nodes and connections
 * drifting slowly, evoking the request/response pipelines and model graphs
 * behind Abhinandan's AI, AR, and backend projects.
 */
const nodes = [
  { x: 12, y: 20, r: 4, delay: 0 },
  { x: 30, y: 55, r: 3, delay: 0.4 },
  { x: 55, y: 15, r: 5, delay: 0.8 },
  { x: 75, y: 40, r: 3.5, delay: 1.2 },
  { x: 90, y: 70, r: 4, delay: 0.6 },
  { x: 45, y: 80, r: 3, delay: 1.6 },
  { x: 65, y: 65, r: 2.5, delay: 1 },
]

const edges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 5],
  [5, 6],
  [6, 3],
]

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid-glow" />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-20 dark:opacity-40"
      >
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#lineGradient)"
            strokeWidth="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        {nodes.map((node, i) => (
          <motion.circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={i % 2 === 0 ? '#3B82F6' : '#8B5CF6'}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 4,
              delay: node.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  )
}
