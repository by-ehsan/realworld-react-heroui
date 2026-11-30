import { API_ROUTES } from '@/api/api_routes'
import { axiosClient } from '@/api/client'
import type { IAxiosResponse } from '@/api/types'
import type { IGetUserProfileResponse } from './types'

export const UserServices = {
  GET_USER_PROFILE(username: string): Promise<IAxiosResponse<IGetUserProfileResponse>> {
    return axiosClient.get<IGetUserProfileResponse>(API_ROUTES.profiles.userProfile(username))
  },
  FOLLOW_USER(username: string): Promise<IAxiosResponse<IGetUserProfileResponse>> {
    return axiosClient.post<IGetUserProfileResponse>(API_ROUTES.profiles.followUser(username))
  },
  UNFOLLOW_USER(username: string): Promise<IAxiosResponse<IGetUserProfileResponse>> {
    return axiosClient.delete<IGetUserProfileResponse>(API_ROUTES.profiles.followUser(username))
  },
}
