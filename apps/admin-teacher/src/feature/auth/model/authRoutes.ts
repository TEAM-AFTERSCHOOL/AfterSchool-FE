import type { AdminTeacherRole } from '../../../shared/store/roles'

export type AuthPage = 'login' | 'signup' | 'password-reset'

export const getAuthPage = (pathname: string): AuthPage | undefined => {
  const [, prefix, page, extra] = pathname.split('/')
  if (extra !== undefined || (prefix !== 'teacher' && prefix !== 'admin')) return
  if (page === 'login' || page === 'signup' || page === 'password-reset') return page
}

export const getAuthPath = (role: AdminTeacherRole, page: AuthPage) => `/${role.toLowerCase()}/${page}`
