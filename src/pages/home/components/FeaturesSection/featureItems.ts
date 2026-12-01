import slide02 from '@/assets/images/DiscoverNewIdeas.png'
import slide03 from '@/assets/images/Followthepeoplebehindthewords.png'
import slide04 from '@/assets/images/Personalize.png'
import slide01 from '@/assets/images/WriteYourNextStory.png'

export type FeatureItem = {
  id: string
  title: string
  description: string
  eyebrow: string
  image?: string
  gradient: string
  accent: string
}

// Replace the `image` values with imported screenshots when they are ready.
export const featureItems: FeatureItem[] = [
  {
    id: 'write',
    eyebrow: 'Create',
    title: 'Write your story',
    description: 'A focused editor with Markdown support and a live preview.',
    gradient: 'from-blue-950 via-blue-800 to-indigo-950',
    accent: 'from-blue-400 via-cyan-300 to-indigo-400',
    image: slide01,
  },
  {
    id: 'discover',
    eyebrow: 'Explore',
    title: 'Discover new ideas',
    description: 'Browse the global feed and find stories worth reading.',
    gradient: 'from-violet-950 via-purple-800 to-fuchsia-950',
    accent: 'from-violet-400 via-fuchsia-300 to-pink-400',
    image: slide02,
  },
  {
    id: 'connect',
    eyebrow: 'Connect',
    title: 'Follow the people behind the words',
    description: 'Follow authors and keep the stories you love close.',
    gradient: 'from-emerald-950 via-teal-800 to-cyan-950',
    accent: 'from-emerald-400 via-cyan-300 to-sky-400',
    image: slide03,
  },
  {
    id: 'personalize',
    eyebrow: 'Personalize',
    title: 'Make it feel like yours',
    description: 'Switch themes and enjoy a thoughtful reading experience.',
    gradient: 'from-amber-950 via-orange-800 to-rose-950',
    accent: 'from-amber-300 via-orange-300 to-rose-400',
    image: slide04,
  },
]
