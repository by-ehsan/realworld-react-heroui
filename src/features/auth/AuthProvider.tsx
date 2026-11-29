import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import type { AuthStatus, IAuthContextValue, ISession } from './types'
import { readStorage, setStorage } from '../../utility/storage'
import { localStorageKey } from '../../constant/localStorageKey'
import { AuthContext } from './AuthContext'

function createDemoSession(username: string, email: string): ISession {
  return {
    user: {
      username,
      email,
      bio: null,
      image: null,
    },
    token: 'demo-token',
  }
}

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

    // TODO: replace this demo session with the login API response.
    const nextSession = createDemoSession(normalizedEmail.split('@')[0], normalizedEmail)

    setStorage(localStorageKey.USER_SESSION, nextSession)
    setSession(nextSession)
    setStatus('authenticated')
  }, [])

  const register = useCallback(async (username: string, email: string, password: string) => {
    const normalizedUsername = username.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedUsername || !normalizedEmail || !password) {
      throw new Error('Username, email and password are required')
    }

    // TODO: replace this demo session with the registration API response.
    const nextSession = createDemoSession(normalizedUsername, normalizedEmail)

    setStorage(localStorageKey.USER_SESSION, nextSession)
    setSession(nextSession)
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
      register,
      logout,
    }),
    [login, logout, register, session, status],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
