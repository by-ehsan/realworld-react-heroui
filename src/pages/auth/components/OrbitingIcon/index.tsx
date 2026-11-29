import { motion, useReducedMotion } from 'framer-motion'
import type { FC } from 'react'
import type { OrbitIcon } from '../../orbitIcons'

type OrbitingIconProps = {
  icon: OrbitIcon
}

export const OrbitingIcon: FC<OrbitingIconProps> = ({ icon }) => {
  const shouldReduceMotion = useReducedMotion() === true
  const size = icon.size ?? 'size-8'

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        <circle cx="50%" cy="50%" r={icon.radius} fill="none" className="stroke-foreground/10" />
      </svg>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 rounded-full"
        style={{
          width: icon.radius * 2,
          height: icon.radius * 2,
          marginLeft: -icon.radius,
          marginTop: -icon.radius,
        }}
        animate={shouldReduceMotion ? undefined : { rotate: icon.reverse ? [0, -360] : [0, 360] }}
        transition={{
          duration: icon.duration,
          delay: -(icon.delay ?? 0),
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'linear',
        }}
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <motion.img
            src={icon.src}
            alt={icon.alt}
            className={`${size} object-contain drop-shadow-lg`}
            animate={
              shouldReduceMotion ? undefined : { rotate: icon.reverse ? [0, 360] : [0, -360] }
            }
            transition={{
              duration: icon.duration,
              delay: -(icon.delay ?? 0),
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear',
            }}
          />
        </div>
      </motion.div>
    </>
  )
}
