export type AuthRole = 'teacher' | 'admin'
export type AuthPage = 'login' | 'signup' | 'password-reset'

export interface AuthRoute {
  role: AuthRole
  page: AuthPage
}

export const getAuthRoute = (pathname: string): AuthRoute => {
  const [roleSegment, pageSegment] = pathname.split('/').filter(Boolean)
  const role = roleSegment === 'admin' ? 'admin' : 'teacher'
  const page = pageSegment === 'signup' || pageSegment === 'password-reset' ? pageSegment : 'login'

  return { role, page }
}

export const getAuthPath = ({ role, page }: AuthRoute) => `/${role}/${page}`
