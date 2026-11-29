import logoForDarkTheme from '@/assets/images/RealWord-logo-Dark.png'
import logoForLightTheme from '@/assets/images/RealWord-logo-light.png'
import { Surface } from '@heroui/react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../../features/theme/useTheme'
import { UserMenu } from './components/ThemeSwitch/UserMenu'

export const PublicHeader: React.FC = () => {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? logoForDarkTheme : logoForLightTheme
  return (
    <header>
      <Surface className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <NavLink to="/" className="shrink-0">
            <img src={logo} alt="RealWorld" className="block h-16 w-auto object-contain" />
          </NavLink>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/editor">New Article</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>

          <div className="flex items-center gap-5">
            {/* <ThemeSwitch /> */}
            <UserMenu />
          </div>
        </div>
      </Surface>
    </header>
  )
}
