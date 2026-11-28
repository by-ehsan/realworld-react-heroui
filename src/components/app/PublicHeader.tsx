import logoForDarkTheme from '@/assets/images/RealWord-logo-Dark.png'
import logoForLightTheme from '@/assets/images/RealWord-logo-light.png'
import { Avatar, Button, Dropdown, Label, Surface } from '@heroui/react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../features/theme/useTheme'

export const PublicHeader: React.FC = () => {
  const { theme, toggleTheme } = useTheme()

  const logo = theme === 'dark' ? logoForDarkTheme : logoForLightTheme
  return (
    <header>
      <Surface className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <NavLink to="/" className="text-xl font-bold h-[17.5]">
            <img src={logo} />
          </NavLink>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/editor">New Article</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>

          <Button
            isIconOnly
            variant="ghost"
            onPress={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </Button>

          <Dropdown>
            <Dropdown.Trigger>
              <Button variant="ghost">
                <Avatar size="sm">
                  <Avatar.Fallback>JD</Avatar.Fallback>
                </Avatar>
                John Doe
              </Button>
            </Dropdown.Trigger>

            <Dropdown.Popover>
              <Dropdown.Menu>
                <Dropdown.Item id="profile">
                  <Label>Profile</Label>
                </Dropdown.Item>
                <Dropdown.Item id="logout">
                  <Label>Logout</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </Surface>
    </header>
  )
}
