export interface IAuthor {
  username: string
  bio: string | null
  image: string | null
  following?: boolean
}

export interface IArticle {
  slug: string
  title: string
  description: string
  tagList: string[]
  createdAt: string
  updatedAt: string
  favorited?: boolean
  favoritesCount: number
  author: IAuthor
}

export interface IArticleResponse {
  articles: IArticle[]
  articlesCount: number
}

export interface IArticleListParams {
  tag?: string
  author?: string
  favorited?: string
  limit?: number
  offset?: number
}

export interface IArticleDetails extends IArticle {
  body: string
}

export interface IArticleDetailsResponse {
  article: IArticleDetails
}

export interface IArticleActionResponse {
  article: IArticle
}

export interface ICreateArticleData {
  title: string
  description: string
  body: string
  tagList: string[]
}

export interface ICreateArticleRequest {
  article: ICreateArticleData
}

export interface ITagResponse {
  tags: string[]
}

export interface IComments {
  id: number
  createdAt: string
  updatedAt: string
  body: string
  author: IAuthor
}
export interface ICommentsResponse {
  comments: IComments[]
}

export interface ICommentsPostResponse {
  comment: IComments
}
export interface ICommentsData {
  comment: {
    body: string
  }
}
