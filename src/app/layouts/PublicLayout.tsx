import { Outlet } from 'react-router-dom'
import { PublicHeader } from '../../components/app/PublicHeader/PublicHeader'
import { PublicFooter } from '@/components/app/PublicFooter'

export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader />

      <main className="flex-1">
        <Outlet />
      </main>

      <PublicFooter />
    </div>
  )
}
