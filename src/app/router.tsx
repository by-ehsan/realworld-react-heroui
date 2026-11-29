import { createBrowserRouter } from 'react-router-dom'

import { RootLayout } from './layouts/RootLayout'
import { HomePage } from '../pages/home'
import { PublicLayout } from './layouts/PublicLayout'
import { NotFoundPage } from '@/pages/notFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <HomePage /> },
          //   { path: 'login', element: <LoginPage /> },
          //   { path: 'register', element: <RegisterPage /> },
          //   { path: 'articles/:slug', element: <ArticlePage /> },
          //   { path: 'profiles/:username', element: <ProfilePage /> },
        ],
      },
      {
        // element: <RequireAuth />,
        children: [
          {
            // element: <AuthenticatedLayout />,
            children: [
              //   { path: 'settings', element: <SettingsPage /> },
              //   { path: 'editor', element: <EditorPage /> },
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
