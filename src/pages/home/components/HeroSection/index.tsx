import { Button, Link, Typography } from '@heroui/react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import gemIcon from '@/assets/icons/ic_gem.svg'
import hintIcon from '@/assets/icons/ic_hint.svg'
import packIcon from '@/assets/icons/ic_pack.svg'
import rocketIcon from '@/assets/icons/ic_rocket.svg'
import atomsIcon from '@/assets/icons/ic_atom.svg'
import { NavLink } from 'react-router-dom'

const storyItems = [
  { text: 'story', icon: packIcon },
  { text: 'ideas', icon: hintIcon },
  { text: 'dream', icon: gemIcon },
  { text: 'journey', icon: rocketIcon },
]

export const HeroSection: React.FC = () => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) return

    const intervalId = window.setInterval(() => {
      setActiveStoryIndex((currentIndex) => (currentIndex + 1) % storyItems.length)
    }, 2800)

    return () => window.clearInterval(intervalId)
  }, [shouldReduceMotion])

  const activeStory = storyItems[activeStoryIndex]
  return (
    <section className="container mx-auto px-4 ">
      <div className="flex flex-col items-center pt-14 pb-12 md:pt-26 md:pb-20 text-center ">
        <div className="mx-auto max-w-5xl font-space-grotesk">
          <Typography.Heading
            level={1}
            className="whitespace-nowrap text-center text-[clamp(1.375rem,6.4vw,1.875rem)] font-bold sm:text-4xl md:text-6xl"
          >
            Write your{' '}
            <span
              aria-live="polite"
              className="relative inline-flex min-h-[1.2em] w-[4.9em] shrink-0 items-center justify-center align-middle text-accent sm:w-50 md:w-60"
            >
              <span className="inline-flex items-center gap-1 whitespace-nowrap sm:gap-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeStory.icon}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, scale: 0.7, rotate: -18, y: -10 }
                    }
                    animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                    exit={
                      shouldReduceMotion ? undefined : { opacity: 0, scale: 0.7, rotate: 18, y: 10 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="shrink-0"
                  >
                    <motion.img
                      src={activeStory.icon}
                      alt=""
                      className="size-7 object-contain sm:size-10 md:size-14"
                      animate={
                        shouldReduceMotion ? undefined : { y: [0, -5, 0], rotate: [-4, 4, -4] }
                      }
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </motion.span>
                </AnimatePresence>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeStory.text}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 20, rotateX: -70, filter: 'blur(8px)' }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: -20, rotateX: 70, filter: 'blur(8px)' }
                    }
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="whitespace-nowrap"
                    style={{ perspective: 800 }}
                  >
                    <Typography
                      type="body"
                      className="whitespace-nowrap text-center text-[clamp(1.375rem,6.4vw,1.875rem)] font-bold sm:text-4xl md:text-6xl"
                    >
                      {activeStory.text}
                    </Typography>
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </Typography.Heading>

          <div className="flex items-center mx-auto justify-center mt-6 gap-1 max-md:flex-wrap max-w-xl text-center">
            <Typography.Paragraph size="base" color="muted" className="max-md:text-center">
              Created With
            </Typography.Paragraph>
            <img width={24} src={atomsIcon} alt="" />
            <Typography.Paragraph size="base" color="muted" className="max-md:basis-full max-md:text-center">
              Powered by{' '}
              <Link href="https://github.com/gothinkster/realworld">
                RealWorld OSS Project <Link.Icon />
              </Link>
            </Typography.Paragraph>
          </div>

          <NavLink to="/articles">
            <Button variant="primary" className="mt-8">
              Explore articles
            </Button>
          </NavLink>
        </div>
      </div>
    </section>
  )
}
