import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'

// Coordinates use the diagram's shared 100 × 100 viewBox.
export function AnimatedBeam({ x, y, delay }: { x: number; y: number; delay: number }) {
  const id = useId()
  const reduceMotion = useReducedMotion()
  const path = `M ${x} ${y} Q ${(x + 50) / 2} 50 50 50`
  const span = (50 - x) * 0.28

  return (
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke="var(--foreground)" strokeOpacity={0.18} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      {!reduceMotion && (
        <>
          <defs>
            <motion.linearGradient
              id={id}
              gradientUnits="userSpaceOnUse"
              y1={0}
              y2={0}
              initial={{ x1: x - span, x2: x }}
              animate={{ x1: [x - span, 50], x2: [x, 50 + span] }}
              transition={{ duration: 3.6, delay, repeat: Infinity, repeatDelay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <stop stopColor="var(--accent)" stopOpacity={0} />
              <stop offset="60%" stopColor="var(--accent)" />
              <stop offset="82%" stopColor="#80bdff" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
            </motion.linearGradient>
          </defs>
          <path d={path} stroke={`url(#${id})`} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
        </>
      )}
    </g>
  )
}
