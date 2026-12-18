import { Layout } from '@afterschool/ui'
import { CourseListHeader } from './feature/courseList/ui/CourseListHeader'
import { CourseTableHeader } from './feature/courseList/ui/CourseTableHeader'
import { MyAfterSchool } from './feature/myAfterSchool/ui/MyAfterSchool'

function App() {
  return (
    <Layout header={{ role: 'STUDENT', name: '이태연', studentNumber: 2114 }}>
      <div className="mx-auto w-[80%] py-[24px]">
        <MyAfterSchool />

        <div className="mt-[40px]">
          <CourseListHeader count={8} />

          <div className="mt-[16px]">
            <CourseTableHeader />
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default App
