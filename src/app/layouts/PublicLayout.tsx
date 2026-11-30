import { Outlet } from 'react-router-dom'
import { PublicHeader } from '../../components/app/PublicHeader/PublicHeader'
import { PublicFooter } from '@/components/app/PublicFooter'

export function PublicLayout() {
  return (
    <>
      <PublicHeader />
      <main className="pt-4">
        <Outlet />
      </main>
      <PublicFooter />
    </>
  )
}
