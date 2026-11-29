import css3Icon from '@/assets/auth/css3.svg'
import figmaIcon from '@/assets/auth/figma.svg'
import html5Icon from '@/assets/auth/html5.svg'
import javascriptIcon from '@/assets/auth/javascript.svg'
import reactIcon from '@/assets/auth/react.svg'
import tailwindIcon from '@/assets/auth/tailwind.svg'
import typescriptIcon from '@/assets/auth/typescript.svg'

export const orbitIcons = [
  {
    src: html5Icon,
    alt: 'HTML5',
    radius: 92,
    duration: 20,
    delay: 20,
  },
  {
    src: css3Icon,
    alt: 'CSS3',
    radius: 92,
    duration: 20,
    delay: 10,
  },
  {
    src: typescriptIcon,
    alt: 'TypeScript',
    radius: 178,
    duration: 24,
    size: 'size-11',
  },
  {
    src: javascriptIcon,
    alt: 'JavaScript',
    radius: 178,
    duration: 24,
    delay: 18,
    size: 'size-11',
  },
  {
    src: tailwindIcon,
    alt: 'Tailwind CSS',
    radius: 132,
    duration: 22,
    delay: 12,
  },
  {
    src: reactIcon,
    alt: 'React',
    radius: 238,
    duration: 30,
    reverse: true,
    size: 'size-11',
  },
  {
    src: figmaIcon,
    alt: 'Figma',
    radius: 238,
    duration: 30,
    delay: 14,
    reverse: true,
    size: 'size-11',
  },
]

export type OrbitIcon = (typeof orbitIcons)[number]
