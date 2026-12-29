import { getAuthPath, getAuthPage } from './feature/auth/model/authRoutes'
import type { AuthPage } from './feature/auth/model/authRoutes'
import { AdminLoginPage } from './feature/auth/ui/AdminLoginPage'
import { AdminPasswordResetFlow } from './feature/auth/ui/AdminPasswordResetFlow'
import { StaffSignUpFlow } from './feature/auth/ui/StaffSignUpFlow'
import { PasswordResetFlow } from './feature/auth/ui/PasswordResetFlow'
import { TeacherLoginPage } from './feature/auth/ui/TeacherLoginPage'

import { Layout } from '@afterschool/ui'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import useRoleStore from './shared/store/roles'
import { CourseEditPage } from './features/course/CourseEditPage'
import { CourseRegistrationPage } from './features/course/CourseRegistrationPage'
import { AdminHeaderDropDown } from './shared/ui/AdminHeaderDropDown'

const AuthScreen = ({ page }: { page: AuthPage }) => {
  const role = useRoleStore((state) => state.role)
  const navigateTo = useNavigate()
  const navigate = (nextPage: AuthPage) => navigateTo(getAuthPath(role, nextPage))

  const onLogin = () => navigate('login')
  const isAdmin = role === 'ADMIN'

  if (page === 'signup') {
    return <StaffSignUpFlow onLogin={onLogin} />
  }

  if (page === 'password-reset') {
    return isAdmin ? (
      <AdminPasswordResetFlow onLogin={onLogin} />
    ) : (
      <PasswordResetFlow onLogin={onLogin} />
    )
  }

  const LoginPage = isAdmin ? AdminLoginPage : TeacherLoginPage

  return (
    <LoginPage
      onSignUp={() => navigate('signup')}
      onResetPassword={() => navigate('password-reset')}
    />
  )
}

const courseRegistrationPath = '/courses/new'

const App = () => {
  const role = useRoleStore((state) => state.role)
  const navigate = useNavigate()
  const pathname = useLocation().pathname.replace(/\/$/, '')
  const isCourseEdit = /^\/courses\/[^/]+\/edit$/.test(pathname)

  const page = getAuthPage(pathname)
  if (page) {
    const path = getAuthPath(role, page)
    if (pathname !== path) return <Navigate to={path} replace />
    return <AuthScreen key={role} page={page} />
  }

  return (
    <Layout
      header={{
        role,
        name: '이태연',
        onLogoClick: () => navigate('/'),
        adminDropdown: <AdminHeaderDropDown />,
      }}
    >
      {pathname === courseRegistrationPath ? (
        <CourseRegistrationPage />
      ) : isCourseEdit ? (
        <CourseEditPage key={pathname} />
      ) : (
        <div>
          <div>페이지 내용</div>
          <Link to={courseRegistrationPath} className="text-brand-base underline">
            강좌 등록
          </Link>
        </div>
      )}
    </Layout>
  )
}

export default App
