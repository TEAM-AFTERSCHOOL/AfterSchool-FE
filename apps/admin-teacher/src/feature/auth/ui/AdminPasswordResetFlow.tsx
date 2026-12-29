import { PasswordResetFlow } from './PasswordResetFlow'

interface AdminPasswordResetFlowProps {
  onLogin: () => void
}

export const AdminPasswordResetFlow = ({ onLogin }: AdminPasswordResetFlowProps) => (
  <PasswordResetFlow onLogin={onLogin} />
)
