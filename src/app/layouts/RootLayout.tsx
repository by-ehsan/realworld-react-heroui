import { Toast } from '@heroui/react'
import { Outlet } from 'react-router-dom'

export function RootLayout() {
  return (
    <>
      <Toast.Provider placement="bottom" />
      <main>
        <Outlet />
      </main>
    </>
  )
}
