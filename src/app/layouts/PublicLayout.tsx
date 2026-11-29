import { Outlet } from 'react-router-dom'
import { PublicHeader } from '../../components/app/PublicHeader/PublicHeader'

export function PublicLayout() {
  return (
    <>
      <PublicHeader />
      <main className="pt-4">
        <Outlet />
      </main>
      {/* <PublicFooter /> */}
    </>
  )
}
