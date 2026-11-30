export interface IAuthor {
  username: string
  bio: string | null
  image: string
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
}

export interface ITagResponse {
  tags: string[]
}
