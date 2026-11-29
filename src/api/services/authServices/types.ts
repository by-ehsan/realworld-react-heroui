export type LoginRequest = {
  email: string
  password: string
}

export type RegisterRequest = {
  username: string
  email: string
  password: string
}

export type AuthUser = {
  username: string
  email: string
  token: string
  bio: string | null
  image: string | null
}

export type AuthResponse = {
  user: AuthUser
}
