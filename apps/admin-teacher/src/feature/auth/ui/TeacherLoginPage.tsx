import { StaffLoginPage } from './StaffLoginPage'
import type { StaffLoginPageProps } from './StaffLoginPage'

type TeacherLoginPageProps = Pick<StaffLoginPageProps, 'onSignUp' | 'onResetPassword'>

export const TeacherLoginPage = (props: TeacherLoginPageProps) => (
  <StaffLoginPage
    {...props}
    description="대덕소프트웨어마이스터고 방과후 온라인 신청 서비스예요."
    passwordHint="설정한 비밀번호를 입력해주세요."
  />
)
