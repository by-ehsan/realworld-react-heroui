import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import type { AuthStatus, IAuthContextValue, ISession } from './types'
import { readStorage } from '../../utility/storage'
import { localStorageKey } from '../../constant/localStorageKey'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<ISession | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')

  useEffect(() => {
    const storedSession = readStorage<ISession>(localStorageKey.USER_SESSION)

    setSession(storedSession)
    setStatus(storedSession ? 'authenticated' : 'unAuthenticated')
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail || !password) {
      throw new Error('Email and password are required')
    }

    // TODO: insert Login API

    localStorage.setItem(localStorageKey.USER_SESSION, JSON.stringify(''))

    // setSession({ bio: '', email: '', image: '', username: '' })
    setStatus('authenticated')
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(localStorageKey.USER_SESSION)
    setSession(null)
    setStatus('unAuthenticated')
  }, [])

  const value = useMemo<IAuthContextValue>(
    () => ({
      status,
      user: session?.user ?? null,
      token: session?.token ?? null,
      isAuthenticated: status === 'authenticated',
      login,
      logout,
    }),
    [login, logout, session, status],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
