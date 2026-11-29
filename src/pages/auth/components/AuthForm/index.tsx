import { useAuth } from '@/features/auth/useAuth'
import {
  Button,
  FieldError,
  Input,
  InputGroup,
  Label,
  Spinner,
  Surface,
  TextField,
  Typography,
} from '@heroui/react'
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useState, type SubmitEvent } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import * as yup from 'yup'
import type { AuthPageProps, FormErrors, FormValues } from '../../types'
import { loginSchema, registerSchema } from '../../validation'

export function AuthForm({ mode }: AuthPageProps) {
  const isRegister = mode === 'register'
  const navigate = useNavigate()
  const { login, register } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [values, setValues] = useState<FormValues>({
    username: '',
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSubmitError('')
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setErrors({})
    setSubmitError('')

    try {
      const schema = isRegister ? registerSchema : loginSchema

      await schema.validate(values, { abortEarly: false })

      if (isRegister) {
        await register(values.username, values.email, values.password)
      } else {
        await login(values.email, values.password)
      }
      navigate('/')
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const nextErrors: FormErrors = {}
        const validationErrors = error.inner.length > 0 ? error.inner : [error]

        validationErrors.forEach((validationError) => {
          const field = validationError.path as keyof FormValues | undefined

          if (field && !nextErrors[field]) {
            nextErrors[field] = validationError.message
          }
        })

        setErrors(nextErrors)
        return
      }

      setSubmitError('Unable to complete this action. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <Surface className="rounded-3xl border border-border/80 bg-surface/65 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
        <Typography.Heading level={1} className="text-3xl font-bold">
          {isRegister ? 'Create your account' : 'Welcome back'}
        </Typography.Heading>

        <Typography.Paragraph color="muted" className="text-sm">
          {isRegister
            ? 'Start sharing your stories with the world.'
            : 'Sign in to continue to your account.'}
        </Typography.Paragraph>

        <form onSubmit={handleSubmit} className="flex flex-col mt-4 gap-4">
          {isRegister && (
            <TextField
              name="username"
              value={values.username}
              onChange={(value) => updateField('username', value)}
              isRequired
              isInvalid={Boolean(errors.username)}
              className="w-full gap-2"
            >
              <Label>Username</Label>
              <Input placeholder="your_username" autoComplete="username" />
              {errors.username && <FieldError>{errors.username}</FieldError>}
            </TextField>
          )}

          <TextField
            name="email"
            type="email"
            value={values.email}
            onChange={(value) => updateField('email', value)}
            isRequired
            isInvalid={Boolean(errors.email)}
            className="w-full gap-2"
          >
            <Label>Email</Label>
            {/* <Input placeholder="you@example.com" autoComplete="email" /> */}
            <InputGroup>
              <InputGroup.Prefix>
                <Mail className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input placeholder="you@example.com" autoComplete="email" />
            </InputGroup>
            {errors.email && <FieldError>{errors.email}</FieldError>}
          </TextField>

          <TextField
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={values.password}
            onChange={(value) => updateField('password', value)}
            isRequired
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            isInvalid={Boolean(errors.password)}
            className="w-full gap-2"
          >
            <Label>Password</Label>
            <InputGroup>
              <InputGroup.Prefix>
                <Lock className="size-4 text-muted" />
              </InputGroup.Prefix>
              <InputGroup.Input
                placeholder="At least 6 characters"
                // autoComplete={isRegister ? 'new-password' : 'current-password'}
              />
              <InputGroup.Suffix>
                <Button
                  type="button"
                  isIconOnly
                  variant="ghost"
                  size="sm"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onPress={() => setShowPassword((current) => !current)}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </Button>
              </InputGroup.Suffix>
            </InputGroup>
            {errors.password && <FieldError>{errors.password}</FieldError>}
          </TextField>

          {submitError && (
            <Typography type="body-sm" className="text-danger">
              {submitError}
            </Typography>
          )}

          <Button type="submit" variant="primary" fullWidth isPending={isSubmitting}>
            {({ isPending }) => (
              <>
                {isPending ? <Spinner color="current" size="sm" /> : null}
                {isPending
                  ? isRegister
                    ? 'Creating account...'
                    : 'Signing in...'
                  : isRegister
                    ? 'Create account'
                    : 'Sign in'}
                {!isPending && <ArrowRight className="size-4" />}
              </>
            )}
          </Button>
        </form>
      </Surface>

      <div className="flex items-center justify-between m-4 gap-4">
        <Typography.Paragraph color="muted" size="sm">
          {isRegister ? 'Already a member?' : 'New here?'}{' '}
          <NavLink
            to={isRegister ? '/login' : '/register'}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            {isRegister ? 'Sign in' : 'Create account'}
          </NavLink>
        </Typography.Paragraph>
      </div>
    </div>
  )
}
