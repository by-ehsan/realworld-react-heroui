export const API_ROUTES = {
  main: 'https://api.realworld.show/api/',
  auth: {
    register: 'users',
    login: 'users/login',
  },
  articles: {
    root: 'articles',
    tags: 'tags',
    articleDetails: (slug: string) => `articles/${slug}`,
    favoriteArticle: (slug: string) => `articles/${slug}/favorite`,
    articleComments: (slug: string) => `articles/${slug}/comments`,
  },
  user: {
    root: 'user',
    updateUser: 'user',
  },
  profiles: {
    userProfile: (username: string) => `profiles/${username}`,
    followUser: (username: string) => `profiles/${username}/follow`,
  },
}
