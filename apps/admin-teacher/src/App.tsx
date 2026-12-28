import { Layout } from '@afterschool/ui'
import useRoleStore from './shared/store/roles'
import { CourseEditPage } from './features/course/CourseEditPage'
import { CourseRegistrationPage } from './features/course/CourseRegistrationPage'

const courseRegistrationPath = '/courses/new'

const App = () => {
  const role = useRoleStore((state) => state.role)
  const pathname = window.location.pathname.replace(/\/$/, '')
  const isCourseEdit = /^\/courses\/[^/]+\/edit$/.test(pathname)

  return (
    <Layout header={{ role, name: '이태연' }}>
      {pathname === courseRegistrationPath ? (
        <CourseRegistrationPage />
      ) : isCourseEdit ? (
        <CourseEditPage key={pathname} />
      ) : (
        <div>
          <div>페이지 내용</div>
          <a href={courseRegistrationPath} className="text-brand-base underline">
            강좌 등록
          </a>
        </div>
      )}
    </Layout>
  )
}

export default App
