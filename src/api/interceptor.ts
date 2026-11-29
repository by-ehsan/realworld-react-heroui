import { API_ROUTES } from '@/api/api_routes'
import { isAxiosError, type InternalAxiosRequestConfig } from 'axios'
import { axiosClient } from './client'
import { localStorageKey } from '@/constant/localStorageKey'
import { readStorage } from '@/utility/storage'
import type { ISession } from '@/features/auth/types'

type ApiRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}

type ApiErrorBody = {
  detail?: unknown
  message?: unknown
  errors?: Record<string, unknown>
}

export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function normalizeApiError(error: unknown): ApiError {
  if (!isAxiosError(error)) {
    return new ApiError(error instanceof Error ? error.message : 'Unexpected error')
  }

  const status = error.response?.status
  const data = error.response?.data as ApiErrorBody | undefined
  const requestUrl = error.config?.url ?? ''
  const isLoginRequest = requestUrl.endsWith(API_ROUTES.auth.login)

  if (isLoginRequest && status === 404) {
    return new ApiError('No account was found with these credentials.', status)
  }

  const firstValidationError = data?.errors
    ? Object.values(data.errors)
        .flatMap((value) => (Array.isArray(value) ? value : [value]))
        .find((value): value is string => typeof value === 'string')
    : undefined

  const serverMessage =
    typeof data?.message === 'string'
      ? data.message
      : typeof data?.detail === 'string'
        ? data.detail
        : undefined

  const message =
    serverMessage ??
    firstValidationError ??
    {
      400: 'Invalid request.',
      401: 'Invalid email or password.',
      403: 'You are not allowed to perform this action.',
      404: 'The requested resource was not found.',
      409: 'This resource already exists.',
      422: 'Some submitted values are invalid.',
      500: 'A server error occurred.',
    }[status ?? 0] ??
    'Something went wrong. Please try again.'

  return new ApiError(message, status)
}

type SetupInterceptorsOptions = {
  onUnauthorized?: () => void
}

export function setupInterceptors({ onUnauthorized }: SetupInterceptorsOptions = {}) {
  const requestInterceptorId = axiosClient.interceptors.request.use((config) => {
    const session = readStorage<ISession>(localStorageKey.USER_SESSION)

    if (session?.token) {
      config.headers.Authorization = `Token ${session.token}`
    }

    return config
  })

  const responseInterceptorId = axiosClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (isAxiosError(error)) {
        const config = error.config as ApiRequestConfig | undefined
        const hasToken = Boolean(config?.headers?.Authorization)

        if (error.response?.status === 401 && hasToken) {
          onUnauthorized?.()
        }
      }

      return Promise.reject(normalizeApiError(error))
    },
  )

  return () => {
    axiosClient.interceptors.request.eject(requestInterceptorId)
    axiosClient.interceptors.response.eject(responseInterceptorId)
  }
}
