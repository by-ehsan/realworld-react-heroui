import { API_ROUTES } from '@/api/api_routes'
import { axiosClient } from '@/api/client'
import type { IAxiosResponse } from '@/api/types'
import type {
  IGetUserProfileResponse,
  IUpdateUserRequest,
  IUserResponse,
} from './types'

export const UserServices = {
  GET_CURRENT_USER(): Promise<IAxiosResponse<IUserResponse>> {
    return axiosClient.get<IUserResponse>(API_ROUTES.user.root)
  },
  UPDATE_CURRENT_USER(data: IUpdateUserRequest): Promise<IAxiosResponse<IUserResponse>> {
    return axiosClient.put<IUserResponse>(API_ROUTES.user.updateUser, data)
  },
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
