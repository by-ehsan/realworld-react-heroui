import logoForDarkTheme from '@/assets/images/RealWord-logo-dark.png'
import logoForLightTheme from '@/assets/images/RealWord-logo-light.png'
import { Surface, Typography } from '@heroui/react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../../features/theme/useTheme'
import { CheckInGithub } from './components/CheckinGithub'
import { UserMenu } from './components/ThemeSwitch/UserMenu'
import { ThemeSwitch } from './components/ThemeSwitch'

export const PublicHeader: React.FC = () => {
  const { theme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const logo = theme === 'dark' ? logoForDarkTheme : logoForLightTheme

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="sticky top-2 z-50">
      <Surface
        className={`bg-transparent transition-all duration-200 ease-out ${
          isScrolled
            ? 'mx-2 md:mx-46 rounded-full border border-border/80 bg-surface/40 shadow-lg backdrop-blur-md'
            : 'border-transparent max-md:border'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 max-md:gap-2 max-md:px-2">
          <div className="flex items-center gap-5 max-md:min-w-0">
            <NavLink to="/" className="md:shrink-0 max-md:min-w-0">
              <img
                src={logo}
                alt="RealWorld"
                className="block h-16 w-auto object-contain max-md:h-11 max-md:max-w-full max-md:object-left"
              />
            </NavLink>
          </div>

          <div className="flex items-center gap-3 max-md:shrink-0 max-md:gap-1">
            <nav className="hidden items-center gap-6 md:flex">
              <NavLink to="/">
                <Typography type="body-sm">My story</Typography>
              </NavLink>
            </nav>
            <CheckInGithub />
            <ThemeSwitch />
            <UserMenu />
          </div>
        </div>
      </Surface>
    </header>
  )
}
