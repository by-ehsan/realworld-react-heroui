import { Typography } from '@heroui/react'
import { useReducedMotion, motion } from 'framer-motion'
import { orbitIcons } from '../../orbitIcons'
import { Ripple } from '../Ripple'
import { OrbitingIcon } from '../OrbitingIcon'

export const TechOrbitDisplay: React.FC = () => {
  const shouldReduceMotion = useReducedMotion() === true

  return (
    <div className="relative flex min-h-155 w-full items-center justify-center overflow-hidden rounded-[2rem] border border-border/70 bg-surface/35 shadow-2xl">
      <Ripple />

      <motion.div
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-start justify-center text-start"
      >
        <Typography.Heading
          level={2}
          className="relative z-10 max-w-sm text-start line text-4xl font-semibold tracking-tight sm:text-6xl"
          style={{
            textShadow: '0 3px 20px var(--background), 0 0 10px var(--background)',
          }}
        >
          sign in to
          <br />
          RealWorld
        </Typography.Heading>
        <Typography.Paragraph color="muted" className="mt-4 max-w-xs text-start text-sm">
          Build your next story with a little motion.
        </Typography.Paragraph>
      </motion.div>

      {orbitIcons.map((icon) => (
        <OrbitingIcon key={icon.alt} icon={icon} />
      ))}
    </div>
  )
}
