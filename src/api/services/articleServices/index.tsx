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
  IArticleListParams,
  ITagResponse,
} from './types'

export const ArticleServices = {
  GET_ALL_ARTICLES(params?: IArticleListParams): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root, { params })
  },
  GET_FEED_ARTICLES(params?: IArticleListParams): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.feed, { params })
  },
  GET_ARTICLES_BY_AUTHOR(
    username: string,
    params?: IArticleListParams,
  ): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root, {
      params: { ...params, author: username },
    })
  },
  GET_ARTICLES_BY_FAVORITE(
    username: string,
    params?: IArticleListParams,
  ): Promise<IAxiosResponse<IArticleResponse>> {
    return axiosClient.get<IArticleResponse>(API_ROUTES.articles.root, {
      params: { ...params, favorited: username },
    })
  },
  GET_ARTICLES_DETAILS(slug: string): Promise<IAxiosResponse<IArticleDetailsResponse>> {
    return axiosClient.get<IArticleDetailsResponse>(API_ROUTES.articles.articleDetails(slug))
  },
  CREATE_ARTICLE(data: ICreateArticleRequest): Promise<IAxiosResponse<IArticleActionResponse>> {
    return axiosClient.post<IArticleActionResponse>(API_ROUTES.articles.root, data)
  },
  UPDATE_ARTICLE(
    slug: string,
    data: ICreateArticleRequest,
  ): Promise<IAxiosResponse<IArticleActionResponse>> {
    return axiosClient.put<IArticleActionResponse>(API_ROUTES.articles.updateArticle(slug), data)
  },
  DELETE_ARTICLE(slug: string): Promise<IAxiosResponse<void>> {
    return axiosClient.delete<void>(API_ROUTES.articles.deleteArticle(slug))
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
  DELETE_ARTICLE_COMMENT(slug: string, commentId: number): Promise<IAxiosResponse<void>> {
    return axiosClient.delete<void>(API_ROUTES.articles.deleteArticleComment(slug, commentId))
  },
}
