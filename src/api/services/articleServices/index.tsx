import { API_ROUTES } from '@/api/api_routes'
import { axiosClient } from '@/api/client'
import type { IAxiosResponse } from '@/api/types'
import type {
  IArticleActionResponse,
  IArticleDetailsResponse,
  ICreateArticleRequest,
  IArticleResponse,
  ICommentsData,
  ICommentsPostResponse,
  ICommentsResponse,
  ITagResponse,
} from './types'

export const ArticleServices = {
  GET_ALL_ARTICLES(): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root)
  },
  GET_ARTICLES_BY_AUTHOR(username: string): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root, {
      params: { author: username },
    })
  },
  GET_ARTICLES_BY_FAVORITE(username: string): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root, {
      params: { favorited: username },
    })
  },
  GET_ARTICLES_DETAILS(slug: string): Promise<IAxiosResponse<IArticleDetailsResponse>> {
    return axiosClient.get<IArticleDetailsResponse>(API_ROUTES.articles.articleDetails(slug))
  },
  CREATE_ARTICLE(data: ICreateArticleRequest): Promise<IAxiosResponse<IArticleActionResponse>> {
    return axiosClient.post<IArticleActionResponse>(API_ROUTES.articles.root, data)
  },
  FAVORITE_ARTICLE(slug: string): Promise<IAxiosResponse<IArticleActionResponse>> {
    return axiosClient.post<IArticleActionResponse>(API_ROUTES.articles.favoriteArticle(slug))
  },
  UNFAVORITE_ARTICLE(slug: string): Promise<IAxiosResponse<IArticleActionResponse>> {
    return axiosClient.delete<IArticleActionResponse>(API_ROUTES.articles.favoriteArticle(slug))
  },
  GET_POPULAR_TAGS(): Promise<IAxiosResponse<ITagResponse>> {
    return axiosClient.get<ITagResponse>(API_ROUTES.articles.tags)
  },
  GET_ARTICLE_COMMENTS(slug: string): Promise<IAxiosResponse<ICommentsResponse>> {
    return axiosClient.get<ICommentsResponse>(API_ROUTES.articles.articleComments(slug))
  },
  POST_ARTICLE_COMMENTS(
    slug: string,
    data: ICommentsData,
  ): Promise<IAxiosResponse<ICommentsPostResponse>> {
    return axiosClient.post<ICommentsPostResponse>(API_ROUTES.articles.articleComments(slug), data)
  },
}
