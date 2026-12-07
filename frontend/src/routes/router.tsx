import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { BoardPage } from '@/pages/board-page'
import { BoardsPage } from '@/pages/boards-page'
import { CardPage } from '@/pages/card-page'
import { DevTokensPage } from '@/pages/dev-tokens-page'
import { LoginPage } from '@/pages/login-page'
import { NotFoundPage } from '@/pages/not-found-page'
import { ProfilePage } from '@/pages/profile-page'
import { ProfileSecurityPage } from '@/pages/profile-security-page'
import { RegisterPage } from '@/pages/register-page'

// Routes: docs/02-ky-thuat/ke-hoach-ky-thuat.md §7. Served under /app/ (architecture §1).
const routes: RouteObject[] = [
  { path: '/', element: <Navigate to="/boards" replace /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/boards', element: <BoardsPage /> },
  { path: '/b/:boardId', element: <BoardPage /> },
  { path: '/c/:cardId', element: <CardPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/profile/security', element: <ProfileSecurityPage /> },
  ...(import.meta.env.DEV ? [{ path: '/_tokens', element: <DevTokensPage /> }] : []),
  { path: '*', element: <NotFoundPage /> },
]

export const router = createBrowserRouter(routes, { basename: '/app' })
