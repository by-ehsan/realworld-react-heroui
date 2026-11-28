import { Avatar, Button, Dropdown, Label, Surface } from '@heroui/react'
import { NavLink } from 'react-router-dom'

export const PublicHeader: React.FC = () => {
  return (
    <header>
      <Surface className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <NavLink to="/" className="text-xl font-bold">
            RealWorld
          </NavLink>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/editor">New Article</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>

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
