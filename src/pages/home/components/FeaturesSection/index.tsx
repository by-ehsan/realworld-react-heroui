import { Button, Card, Typography } from '@heroui/react'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState, type CSSProperties } from 'react'
import { featureItems, type FeatureItem } from './featureItems'

const slideInterval = 10000

function FeaturePlaceholder({ item }: { item: FeatureItem }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-full overflow-hidden rounded-3xl bg-linear-to-br ${item.gradient} p-4`}
    >
      <div className="absolute -left-20 -top-20 size-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-10 size-72 rounded-full bg-black/20 blur-3xl" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-black/20 p-4 shadow-2xl backdrop-blur-md sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-white/80" />
            <span className="size-2 rounded-full bg-white/40" />
            <span className="size-2 rounded-full bg-white/20" />
          </div>
          <div className="h-2 w-20 rounded-full bg-white/15" />
        </div>

        <div className="mt-5 grid flex-1 gap-3 sm:grid-cols-[0.32fr_1fr]">
          <div className="hidden rounded-xl border border-white/10 bg-black/20 p-3 sm:block">
            <div className="h-2 w-12 rounded-full bg-white/30" />
            <div className="mt-6 space-y-3">
              <span className="block h-2 rounded-full bg-white/20" />
              <span className="block h-2 w-4/5 rounded-full bg-white/15" />
              <span className="block h-2 w-3/5 rounded-full bg-white/15" />
              <span className="block h-8 rounded-lg bg-white/10" />
            </div>
          </div>

          <div className="flex flex-col rounded-xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="h-3 w-24 rounded-full bg-white/35" />
                <div className="mt-3 h-7 w-44 max-w-full rounded-full bg-white/75" />
              </div>
              <div className="size-9 rounded-xl bg-white/20" />
            </div>

            <div className="mt-6 flex flex-1 items-end gap-2">
              {[45, 70, 52, 86, 62, 92, 75].map((height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-t-md bg-white/25"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <span className="h-10 rounded-lg bg-white/10" />
              <span className="h-10 rounded-lg bg-white/10" />
              <span className="h-10 rounded-lg bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface FeatureSlideProps {
  item: FeatureItem
  isActive: boolean
  shouldReduceMotion: boolean
  className?: string
  onSelect: () => void
}

function FeatureSlide({
  item,
  isActive,
  shouldReduceMotion,
  className,
  onSelect,
}: FeatureSlideProps) {
  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`Show ${item.title}`}
      aria-pressed={isActive}
      animate={{ opacity: isActive ? 1 : 0.72 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
      className={`min-w-0 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 ${className ?? ''}`}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect()
        }
      }}
    >
      <Card variant="transparent" className="h-full gap-0 p-0">
        <div className="h-[clamp(18rem,38vw,32rem)] overflow-hidden rounded-lg">
          {item.image ? (
            <img
              src={item.image}
              alt={`${item.title} preview`}
              className="h-full w-full object-cover object-[12%_center]"
              loading="lazy"
            />
          ) : (
            <FeaturePlaceholder item={item} />
          )}
        </div>
      </Card>
    </motion.div>
  )
}

export const FeaturesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const shouldReduceMotion = useReducedMotion() === true

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % featureItems.length)
    }, slideInterval)

    return () => window.clearInterval(intervalId)
  }, [isPaused, shouldReduceMotion])

  const desktopGridColumns = featureItems
    .map((_, index) => (index === activeIndex ? 'minmax(0, 3.2fr)' : 'minmax(0, 1fr)'))
    .join(' ')

  return (
    <section
      aria-labelledby="features-heading"
      className="border-b border-border/70 py-12 sm:py-16"
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false)
        }
      }}
      onFocusCapture={() => setIsPaused(true)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <Typography type="body-sm" className="font-medium text-accent">
              Features
            </Typography>
            <Typography.Heading
              id="features-heading"
              level={2}
              className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              Everything you need to share a better story.
            </Typography.Heading>
          </div>

          <Typography.Paragraph color="muted" className="max-w-2xl text-lg leading-8">
            A small, focused social publishing experience built to show how thoughtful frontend
            architecture can make a product feel simple.
          </Typography.Paragraph>
        </div>

        <div aria-label="Product features" aria-roledescription="carousel" className="mt-14">
          <div
            className="hidden gap-2 motion-safe:transition-[grid-template-columns] motion-safe:duration-450 md:grid lg:gap-3"
            style={{ gridTemplateColumns: desktopGridColumns }}
          >
            {featureItems.map((item, index) => (
              <FeatureSlide
                key={item.id}
                item={item}
                isActive={index === activeIndex}
                shouldReduceMotion={shouldReduceMotion}
                onSelect={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <div className="md:hidden">
            <FeatureSlide
              item={featureItems[activeIndex]}
              isActive
              shouldReduceMotion={shouldReduceMotion}
              className="w-full"
              onSelect={() => setActiveIndex(activeIndex)}
            />
          </div>
        </div>

        <div
          className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 motion-safe:transition-[grid-template-columns] motion-safe:duration-450 md:gap-2 lg:gap-3 md:grid-cols-(--feature-grid-columns)"
          style={{ '--feature-grid-columns': desktopGridColumns } as CSSProperties}
        >
          {featureItems.map((item, index) => {
            const isActive = index === activeIndex

            return (
              <Button
                key={item.id}
                aria-label={`Show ${item.title}`}
                aria-pressed={isActive}
                className={`h-auto md:min-h-44 w-full min-w-0 flex-col items-stretch justify-start gap-3 rounded-none p-0 text-start whitespace-normal hover:bg-transparent ${
                  isActive ? '' : 'md:opacity-80'
                }`}
                variant="ghost"
                onPress={() => setActiveIndex(index)}
              >
                <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    className={`h-full bg-linear-to-r ${item.accent}`}
                    initial={false}
                    animate={{ width: isActive ? '100%' : '0%' }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
                  />
                </div>
                <div className="min-w-0 wrap-anywhere whitespace-normal">
                  <Typography
                    type="body-sm"
                    className={isActive ? 'font-semibold leading-5' : 'leading-5'}
                  >
                    {item.title}
                  </Typography>
                  <Typography type="body-xs" color="muted" className="mt-2 leading-5">
                    {item.description}
                  </Typography>
                </div>
              </Button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
