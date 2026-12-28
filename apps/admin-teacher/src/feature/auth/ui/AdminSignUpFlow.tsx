import { StaffSignUpFlow } from './StaffSignUpFlow'

interface AdminSignUpFlowProps {
  onLogin: () => void
}

export const AdminSignUpFlow = ({ onLogin }: AdminSignUpFlowProps) => (
  <StaffSignUpFlow role="admin" onLogin={onLogin} />
)
