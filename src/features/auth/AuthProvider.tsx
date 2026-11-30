import { setupInterceptors } from '@/api/interceptor'
import { AuthServices } from '@/api/services/authServices'
import { toast } from '@heroui/react'
import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { localStorageKey } from '../../constant/localStorageKey'
import { readStorage, setStorage } from '../../utility/storage'
import { AuthContext } from './AuthContext'
import type { AuthStatus, IAuthContextValue, ISession, TUser } from './types'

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

    try {
      const response = await AuthServices.USER_LOGIN({
        email: normalizedEmail,
        password,
      })

      const { user } = response.data

      const nextSession: ISession = {
        user: {
          username: user.username,
          email: user.email,
          bio: user.bio,
          image: user.image,
        },
        token: user.token,
      }

      setStorage(localStorageKey.USER_SESSION, nextSession)
      setSession(nextSession)
      setStatus('authenticated')
    } catch (error) {
      toast.danger(
        error instanceof Error ? error.message : 'Unable to complete login. Please try again.',
      )
      throw error
    }
  }, [])

  const register = useCallback(async (username: string, email: string, password: string) => {
    const normalizedUsername = username.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedUsername || !normalizedEmail || !password) {
      throw new Error('Username, email and password are required')
    }

    try {
      const response = await AuthServices.USER_REGISTER({
        username: normalizedUsername,
        email: normalizedEmail,
        password,
      })

      const { user } = response.data

      const nextSession: ISession = {
        user: {
          username: user.username,
          email: user.email,
          bio: user.bio,
          image: user.image,
        },
        token: user.token,
      }

      setStorage(localStorageKey.USER_SESSION, nextSession)
      setSession(nextSession)
      setStatus('authenticated')
    } catch (error) {
      toast.danger(
        error instanceof Error ? error.message : 'Unable to complete login. Please try again.',
      )
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(localStorageKey.USER_SESSION)
    setSession(null)
    setStatus('unAuthenticated')
  }, [])

  const updateUser = useCallback((nextUser: TUser) => {
    setSession((currentSession) => {
      if (!currentSession) return currentSession

      const nextSession: ISession = {
        ...currentSession,
        user: nextUser,
      }

      setStorage(localStorageKey.USER_SESSION, nextSession)
      return nextSession
    })
  }, [])

  useEffect(() => {
    return setupInterceptors({
      onUnauthorized: logout,
    })
  }, [logout])

  const value = useMemo<IAuthContextValue>(
    () => ({
      status,
      user: session?.user ?? null,
      token: session?.token ?? null,
      isAuthenticated: status === 'authenticated',
      login,
      register,
      updateUser,
      logout,
    }),
    [login, logout, register, session, status, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
