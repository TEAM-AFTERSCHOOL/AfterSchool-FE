import { StaffSignUpFlow } from './StaffSignUpFlow'

interface TeacherSignUpFlowProps {
  onLogin: () => void
}

export const TeacherSignUpFlow = ({ onLogin }: TeacherSignUpFlowProps) => (
  <StaffSignUpFlow role="teacher" onLogin={onLogin} />
)
