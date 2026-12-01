import { createBrowserRouter } from 'react-router-dom'

import { AuthPage } from '../pages/auth'
import { HomePage } from '../pages/home'
import { PublicLayout } from './layouts/PublicLayout'
import { RootLayout } from './layouts/RootLayout'
import { NotFoundPage } from '@/pages/notFound'
import { ArticlePage } from '@/pages/articles'
import { ArticleDetailsPage } from '@/pages/articles/ArticleDetailsPage'
import { AuthenticatedLayout } from './layouts/AuthenticatedLayout'
import { ProfilePage } from '@/pages/profile'
import { RequireAuth } from './guards/RequireAuth'
import { SettingsPage } from '@/pages/settings'
import { EditorPage } from '@/pages/articles/ArticleEditor'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'articles', element: <ArticlePage /> },
          { path: 'articles/:slug', element: <ArticleDetailsPage /> },
          { path: 'profiles/:username', element: <ProfilePage /> },
        ],
      },
      { path: 'login', element: <AuthPage mode="login" /> },
      { path: 'register', element: <AuthPage mode="register" /> },
      {
        element: <RequireAuth />,
        children: [
          {
            element: <AuthenticatedLayout />,
            children: [
              { path: 'settings', element: <SettingsPage /> },
              { path: 'editor', element: <EditorPage /> },
              //   { path: 'editor/:slug', element: <EditorPage /> },
            ],
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
