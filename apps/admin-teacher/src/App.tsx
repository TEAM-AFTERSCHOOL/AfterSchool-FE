import { Layout } from '@afterschool/ui'
import useRoleStore from './shared/store/roles'

function App() {
  const role = useRoleStore((state) => state.role)

  return (
    <Layout header={{ role, name: '이태연' }}>
      <div>페이지 내용</div>
    </Layout>
  )
}

export default App
