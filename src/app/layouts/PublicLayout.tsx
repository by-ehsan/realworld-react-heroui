import { Outlet } from 'react-router-dom'
import { PublicHeader } from '../../components/app/PublicHeader/PublicHeader'

export function PublicLayout() {
  return (
    <>
      <PublicHeader />
      <Outlet />
      {/* <PublicFooter /> */}
    </>
  )
}
