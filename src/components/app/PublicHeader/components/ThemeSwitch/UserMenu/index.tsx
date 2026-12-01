import { useAuth } from '@/features/auth/useAuth'
import { Button, Dropdown, Label, Separator, Spinner } from '@heroui/react'
import { LogOut, SquarePlus, SquareText, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export const UserMenu: React.FC = () => {
  const { status, user, logout } = useAuth()

  return (
    <>
      {status === 'loading' && (
        <Button isPending isIconOnly>
          {({ isPending }) => <>{isPending ? <Spinner color="current" size="sm" /> : null}</>}
        </Button>
      )}
      {status === 'unAuthenticated' && (
        <NavLink to={'/login'}>
          <Button>Get stated</Button>
        </NavLink>
      )}
      {status === 'authenticated' && (
        <Dropdown>
          <Button variant="tertiary" aria-label="Menu" className="max-md:max-w-24">
            <span className="max-md:truncate">{user?.username}</span>
          </Button>
          <Dropdown.Popover>
            <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
              <Dropdown.Item id="new-file" textValue="NewArticle">
                <SquarePlus className="size-4 shrink-0 text-muted" />
                <NavLink to="/editor">
                  <Label>New Article</Label>
                </NavLink>
              </Dropdown.Item>
            </Dropdown.Menu>
            <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
              <Dropdown.Item id="new-file" textValue="YourArticle">
                <SquareText className="size-4 shrink-0 text-muted" />
                <NavLink to={`/articles`}>
                  <Label>Global Article</Label>
                </NavLink>
              </Dropdown.Item>
            </Dropdown.Menu>
            <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
              <Dropdown.Item id="new-file" textValue="Profile">
                <User className="size-4 shrink-0 text-muted" />
                <NavLink to={`/profiles/${user?.username}`}>
                  <Label>Profile</Label>
                </NavLink>
              </Dropdown.Item>
            </Dropdown.Menu>
            <Separator />
            <Dropdown.Menu onAction={() => logout()}>
              <Dropdown.Item id="new-file" textValue="Logout" variant="danger">
                <LogOut className="size-4 shrink-0 text-danger" />
                <Label>Logout</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
      )}
    </>
  )
}
