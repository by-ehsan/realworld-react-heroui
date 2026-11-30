import { useAuth } from '@/features/auth/useAuth'
import { Outlet, useNavigate } from 'react-router-dom'

export const AuthenticatedLayout: React.FC = () => {
  const navigator = useNavigate()
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) {
    navigator('/login')
  }
  return (
    <main>
      <Outlet />
    </main>
  )
}
