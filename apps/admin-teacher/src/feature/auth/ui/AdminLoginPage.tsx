import { StaffLoginPage } from './StaffLoginPage'
import type { StaffLoginPageProps } from './StaffLoginPage'

type AdminLoginPageProps = Pick<StaffLoginPageProps, 'onSignUp' | 'onResetPassword'>

export const AdminLoginPage = (props: AdminLoginPageProps) => (
  <StaffLoginPage {...props} description="대덕소프트웨어마이스터고 방과후 관리자 서비스예요." />
)
