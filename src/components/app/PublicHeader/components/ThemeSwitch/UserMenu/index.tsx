import { useAuth } from '@/features/auth/useAuth'
import { Button, Spinner } from '@heroui/react'
import { NavLink } from 'react-router-dom'

export const UserMenu: React.FC = () => {
  const { status } = useAuth()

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
    </>
  )
}
