export type AuthStatus = 'loading' | 'authenticated' | 'unAuthenticated'

export type TUser = {
  username: string
  email: string
  bio: string | null
  image: string | null
}

export interface ISession {
  user: TUser
  token: string | null
}

export interface IAuthContextValue {
  status: AuthStatus
  user: TUser | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (username: string, email: string, password: string) => Promise<void>
  updateUser: (user: TUser) => void
  logout: () => void
}
