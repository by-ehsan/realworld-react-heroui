import { Toast } from '@heroui/react'
import { useCallback, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/app/PageTransition'

export function RootLayout() {
  const { pathname } = useLocation()
  const [transition, setTransition] = useState({ pathname, playing: false })
  if (transition.pathname !== pathname) {
    setTransition({ pathname, playing: true })
  }
  const finish = useCallback(() => {
    setTransition(current => current.pathname === pathname ? { pathname, playing: false } : current)
  }, [pathname])

  return (
    <>
      <Toast.Provider placement="bottom" />
      <main inert={transition.playing} className={transition.playing ? 'invisible' : undefined}>
        <Outlet />
      </main>
      {transition.playing && <PageTransition key={pathname} onComplete={finish} />}
    </>
  )
}
