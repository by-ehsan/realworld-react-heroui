export const API_ROUTES = {
  main: 'https://api.realworld.show/api/',
  auth: {
    register: 'users',
    login: 'users/login',
  },
  articles: {
    root: 'articles',
    articleDetails: (slug: string) => `articles/${slug}`,
    tags: 'tags',
  },
}
