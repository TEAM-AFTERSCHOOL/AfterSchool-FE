import { getAuthPath, getAuthRoute } from './feature/auth/model/authRoutes'
import type { AuthPage } from './feature/auth/model/authRoutes'
import { AdminLoginPage } from './feature/auth/ui/AdminLoginPage'
import { AdminPasswordResetFlow } from './feature/auth/ui/AdminPasswordResetFlow'
import { AdminSignUpFlow } from './feature/auth/ui/AdminSignUpFlow'
import { PasswordResetFlow } from './feature/auth/ui/PasswordResetFlow'
import { TeacherLoginPage } from './feature/auth/ui/TeacherLoginPage'
import { TeacherSignUpFlow } from './feature/auth/ui/TeacherSignUpFlow'

import { Layout } from '@afterschool/ui'
import { Link, useLocation, useNavigate } from 'react-router'
import useRoleStore from './shared/store/roles'
import { CourseEditPage } from './features/course/CourseEditPage'
import { CourseRegistrationPage } from './features/course/CourseRegistrationPage'
import { AdminHeaderDropDown } from './shared/ui/AdminHeaderDropDown'

const AuthScreen = ({ pathname }: { pathname: string }) => {
  const route = getAuthRoute(pathname)
  const navigateTo = useNavigate()
  const navigate = (page: AuthPage) => navigateTo(getAuthPath({ role: route.role, page }))

  const onLogin = () => navigate('login')
  const isAdmin = route.role === 'admin'

  if (route.page === 'signup') {
    return isAdmin ? <AdminSignUpFlow onLogin={onLogin} /> : <TeacherSignUpFlow onLogin={onLogin} />
  }

  if (route.page === 'password-reset') {
    return isAdmin ? (
      <AdminPasswordResetFlow onLogin={onLogin} />
    ) : (
      <PasswordResetFlow onLogin={onLogin} />
    )
  }

  const LoginPage = isAdmin ? AdminLoginPage : TeacherLoginPage

  if (/^\/(teacher|admin)\/(login|signup|password-reset)$/.test(pathname)) {
    return <AuthScreen pathname={pathname} />
  }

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

  if (/^\/(teacher|admin)\/(login|signup|password-reset)$/.test(pathname)) {
    return <AuthScreen pathname={pathname} />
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
