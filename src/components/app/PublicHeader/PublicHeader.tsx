import logoForDarkTheme from '@/assets/images/RealWord-logo-Dark.png'
import logoForLightTheme from '@/assets/images/RealWord-logo-light.png'
import { Surface, Typography } from '@heroui/react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../../features/theme/useTheme'
import { CheckInGithub } from './components/CheckinGithub'
import { UserMenu } from './components/ThemeSwitch/UserMenu'

export const PublicHeader: React.FC = () => {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? logoForDarkTheme : logoForLightTheme
  return (
    <header>
      <Surface className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-5">
            <NavLink to="/" className="shrink-0">
              <img src={logo} alt="RealWorld" className="block h-16 w-auto object-contain" />
            </NavLink>
          </div>

          <div className="flex items-center gap-5">
            <nav className="hidden items-center gap-6 md:flex">
              <NavLink to="/">
                <Typography type="body-sm">My story</Typography>
              </NavLink>
            </nav>
            <CheckInGithub />
            {/* <ThemeSwitch /> */}
            <UserMenu />
          </div>
        </div>
      </Surface>
    </header>
  )
}
