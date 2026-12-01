import { Typography } from '@heroui/react'
import axiosIcon from '@/assets/icons/axios-logo.png'
import heroUIIcon from '@/assets/icons/heroui-seeklogo.svg'
import routerIcon from '@/assets/icons/reactrouter-logo.png'
import reactIcon from '@/assets/auth/react.svg'
import typescriptIcon from '@/assets/auth/typescript.svg'
import tailwindIcon from '@/assets/auth/tailwind.svg'
import darkLogo from '@/assets/images/RealWord-logo-dark.png'
import lightLogo from '@/assets/images/RealWord-logo-light.png'
import { useTheme } from '@/features/theme/useTheme'
import { AnimatedBeam } from './AnimatedBeam'

const technologies = [
  { name: 'React', image: reactIcon, x: 17, y: 18 },
  { name: 'TypeScript', image: typescriptIcon, x: 13, y: 50 },
  { name: 'React Router', image: routerIcon, x: 17, y: 82 },
  { name: 'HeroUI', image: heroUIIcon, x: 83, y: 18 },
  { name: 'Tailwind CSS', image: tailwindIcon, x: 87, y: 50 },
  { name: 'Axios', image: axiosIcon, x: 83, y: 82 },
]

export function ArchitectureSection() {
  const { theme } = useTheme()

  return (
    <section
      aria-labelledby="architecture-heading"
      className="container mx-auto px-4 py-14 md:py-24"
    >
      <Typography.Heading
        id="architecture-heading"
        level={2}
        className="text-center font-space-grotesk text-3xl font-semibold sm:text-5xl"
      >
        Inside RealWorld
      </Typography.Heading>
      <Typography.Paragraph color="muted" className="mx-auto mt-3 max-w-xl text-center">
        React Router connects the pages, HeroUI and Tailwind shape the interface, and Axios connects
        the editor and feeds to the RealWorld API.
      </Typography.Paragraph>

      <figure
        aria-label="Technologies powering RealWorld"
        className="relative isolate mx-auto mt-8 h-72 max-w-3xl sm:h-96"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--muted)_1px,transparent_1px)] bg-size-[16px_16px] opacity-35 mask-[radial-gradient(ellipse_at_center,black_30%,transparent_77%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {technologies.map(({ name, x, y }, index) => (
            <AnimatedBeam key={name} x={x} y={y} delay={index * 0.3} />
          ))}
        </svg>
        {technologies.map(({ name, image, x, y }) => (
          <div
            key={name}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute grid size-11 -translate-1/2 place-items-center rounded-xl border border-border bg-surface shadow-sm sm:size-16 sm:rounded-2xl"
          >
            <img
              alt=""
              src={image}
              className={`size-5 object-contain sm:size-7 ${image === heroUIIcon && theme === 'dark' ? 'brightness-0 invert' : ''}`}
            />
            <span className="absolute top-full mt-1.5 whitespace-nowrap text-xs font-medium sm:text-sm">
              {name}
            </span>
          </div>
        ))}
        <div className="absolute left-1/2 top-1/2 flex h-16 w-24 -translate-1/2 items-center justify-center rounded-2xl border border-accent/30 bg-surface px-2 shadow-lg shadow-accent/10 sm:h-24 sm:w-44 sm:px-4">
          {/* Both 609 × 203 assets have asymmetric padding. Center the visible mark. */}
          <img
            alt="RealWorld"
            src={theme === 'dark' ? darkLogo : lightLogo}
            className="block h-auto w-full translate-x-[4.1%] -translate-y-[3.2%]"
          />
        </div>
      </figure>
    </section>
  )
}
