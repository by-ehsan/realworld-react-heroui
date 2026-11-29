import { useReducedMotion, motion } from 'framer-motion'

export const Ripple: React.FC = () => {
  const shouldReduceMotion = useReducedMotion() === true

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden mask-[linear-gradient(to_bottom,black,transparent)]">
      {Array.from({ length: 10 }, (_, index) => {
        const size = 170 + index * 62

        return (
          <span
            key={size}
            className="absolute left-1/2 top-1/2"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
            }}
          >
            <motion.span
              className="block size-full rounded-full border border-foreground/10 bg-foreground/5"
              animate={shouldReduceMotion ? undefined : { scale: [1, 0.9, 1] }}
              transition={{
                duration: 2.2,
                delay: index * 0.08,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </span>
        )
      })}
    </div>
  )
}
