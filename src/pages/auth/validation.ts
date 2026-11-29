import * as yup from 'yup'
import { EMAIL_REGEX, USERNAME_REGEX } from '@/constant/regex'

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required('Email is required')
    .matches(EMAIL_REGEX, 'Enter a valid email address'),

  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = loginSchema.shape({
  username: yup
    .string()
    .trim()
    .required('Username is required')
    .matches(USERNAME_REGEX, 'Username must be 3–20 characters'),
})
