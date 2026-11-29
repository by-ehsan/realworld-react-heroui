import type { IAxiosResponse } from '@/api/types'
import type { AuthResponse, LoginRequest, RegisterRequest } from './types'
import { axiosClient } from '@/api/client'
import { API_ROUTES } from '@/api/api_routes'

export const AuthServices = {
  USER_REGISTER(data: RegisterRequest): Promise<IAxiosResponse<AuthResponse>> {
    return axiosClient.post<AuthResponse>(API_ROUTES.auth.register, { user: data })
  },

  USER_LOGIN(data: LoginRequest): Promise<IAxiosResponse<AuthResponse>> {
    return axiosClient.post<AuthResponse>(API_ROUTES.auth.login, { user: data })
  },
}
