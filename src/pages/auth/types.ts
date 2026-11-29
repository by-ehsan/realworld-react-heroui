export type AuthMode = 'login' | 'register'

export type AuthPageProps = {
  mode: AuthMode
}

export type FormValues = {
  username: string
  email: string
  password: string
}

export type FormErrors = Partial<Record<keyof FormValues, string>>
