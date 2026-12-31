import { useState } from 'react'
import { getAuthPath, getAuthRoute } from './feature/auth/model/authRoutes'
import type { AuthPage, AuthRoute } from './feature/auth/model/authRoutes'
import { AdminLoginPage } from './feature/auth/ui/AdminLoginPage'
import { AdminPasswordResetFlow } from './feature/auth/ui/AdminPasswordResetFlow'
import { StaffSignUpFlow } from './feature/auth/ui/StaffSignUpFlow'
import { PasswordResetFlow } from './feature/auth/ui/PasswordResetFlow'
import { TeacherLoginPage } from './feature/auth/ui/TeacherLoginPage'

import { Layout } from '@afterschool/ui'
import { Link, useLocation, useNavigate } from 'react-router'
import useRoleStore from './shared/store/roles'
import { CourseEditPage } from './features/course/CourseEditPage'
import { CourseRegistrationPage } from './features/course/CourseRegistrationPage'
import { AdminHeaderDropDown } from './shared/ui/AdminHeaderDropDown'
import { PeriodSettingsPage } from './pages/PeriodSettingsPage'

const AuthScreen = ({ page, role }: AuthRoute) => {
  const navigateTo = useNavigate()
  const navigate = (nextPage: AuthPage) => navigateTo(getAuthPath(role, nextPage))

  const onLogin = () => navigate('login')
  const isAdmin = role === 'ADMIN'

  if (page === 'signup') {
    return <StaffSignUpFlow onLogin={onLogin} isAdmin={isAdmin} />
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
  const [activeAdminMenu, setActiveAdminMenu] = useState('강좌 관리')
  const role = useRoleStore((state) => state.role)
  const navigate = useNavigate()
  const pathname = useLocation().pathname.replace(/\/$/, '')
  const isCourseEdit = /^\/courses\/[^/]+\/edit$/.test(pathname)

  const authRoute = getAuthRoute(pathname)
  if (authRoute) {
    return <AuthScreen key={authRoute.role} {...authRoute} />
  }

  return (
    <Layout
      header={{
        role,
        name: '이태연',
        onLogoClick: () => {
          setActiveAdminMenu('강좌 관리')
          navigate('/')
        },
        adminDropdown: <AdminHeaderDropDown />,
        activeAdminMenu,
        onAdminMenuChange: setActiveAdminMenu,
      }}
    >
      {role === 'ADMIN' && activeAdminMenu === '수강 신청 기간 설정' ? (
        <PeriodSettingsPage />
      ) : pathname === courseRegistrationPath ? (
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
