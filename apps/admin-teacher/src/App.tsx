import { TeacherLoginPage } from './feature/auth/ui/TeacherLoginPage'
import { Layout } from '@afterschool/ui'
import { Link, useLocation, useNavigate } from 'react-router'
import useRoleStore from './shared/store/roles'
import { CourseEditPage } from './features/course/CourseEditPage'
import { CourseRegistrationPage } from './features/course/CourseRegistrationPage'
import { AdminHeaderDropDown } from './shared/ui/AdminHeaderDropDown'

const courseRegistrationPath = '/courses/new'

const App = () => {
  const role = useRoleStore((state) => state.role)
  const navigate = useNavigate()
  const pathname = useLocation().pathname.replace(/\/$/, '')
  const isCourseEdit = /^\/courses\/[^/]+\/edit$/.test(pathname)

  if (pathname === '/teacher/login') return <TeacherLoginPage />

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
