import { API_ROUTES } from '@/api/api_routes'
import { axiosClient } from '@/api/client'
import type { IAxiosResponse } from '@/api/types'
import type { IArticleResponse, ITagResponse } from './types'

export const ArticleServices = {
  GET_ALL_ARTICLES(): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root)
  },
  GET_POPULAR_TAGS(): Promise<IAxiosResponse<ITagResponse>> {
    return axiosClient.get<ITagResponse>(API_ROUTES.articles.tags)
  },

  //   USER_LOGIN(data: LoginRequest): Promise<IAxiosResponse<AuthResponse>> {
  //     return axiosClient.post<AuthResponse>(API_ROUTES.auth.login, { user: data })
  //   },
}
