import type { AdminTeacherRole } from '../../../shared/store/roles'

export type AuthPage = 'login' | 'signup' | 'password-reset'

export interface AuthRoute {
  role: AdminTeacherRole
  page: AuthPage
}

export const getAuthRoute = (pathname: string): AuthRoute | undefined => {
  const [, prefix, page, extra] = pathname.split('/')
  if (extra !== undefined || (prefix !== 'teacher' && prefix !== 'admin')) return
  if (page !== 'login' && page !== 'signup' && page !== 'password-reset') return
  return { role: prefix === 'admin' ? 'ADMIN' : 'TEACHER', page }
}

export const getAuthPath = (role: AdminTeacherRole, page: AuthPage) => `/${role.toLowerCase()}/${page}`
