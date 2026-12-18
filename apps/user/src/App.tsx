import { Layout } from '@afterschool/ui'
import { MyAfterSchool } from './feature/myAfterSchool/ui/MyAfterSchool'

function App() {
  return (
    <Layout header={{ role: 'STUDENT', name: '이태연', studentNumber: 2114 }}>
      <div className="mx-auto w-[80%] py-[24px]">
        <MyAfterSchool />
      </div>
    </Layout>
  )
}

export default App
