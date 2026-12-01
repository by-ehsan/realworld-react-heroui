import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import logo from '@/assets/images/by-ehsan-logo.png'
import { useTheme } from '@/features/theme/useTheme'
import { backdropFor, playReveal } from './glassReveal'

export function PageTransition({ onComplete }: { onComplete: () => void }) {
  const { theme } = useTheme()
  const reducedMotion = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }
    if (canvas.current && !fallback) {
      return playReveal(canvas.current, logo, theme, onComplete, () => setFallback(true))
    }
  }, [theme, reducedMotion, fallback, onComplete])

  return (
    <div
      role="status"
      className="fixed inset-0 z-100 grid place-items-center overflow-hidden"
      style={{ backgroundColor: backdropFor(theme) }}
    >
      <span className="sr-only">Opening page</span>
      {fallback ? (
        <motion.img
          alt=""
          src={logo}
          className="size-32 rounded-3xl object-contain"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.6 }}
          onAnimationComplete={onComplete}
        />
      ) : (
        <canvas aria-hidden="true" ref={canvas} className="aspect-square w-full max-w-md" />
      )}
    </div>
  )
}
