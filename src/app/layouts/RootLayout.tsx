import { Outlet } from 'react-router-dom'

export function RootLayout() {
  return (
    <>
      {/* <GlobalNotifications /> */}
      <main>
        <Outlet />
      </main>
    </>
  )
}
