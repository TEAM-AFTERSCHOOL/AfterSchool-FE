import { EmailVerificationForm } from './EmailVerificationForm'
import { StaffSignUpCard } from './StaffSignUpCard'

interface StaffSignUpEmailPageProps {
  initialEmail: string
  onVerified: (email: string) => void
  onLogin: () => void
  description: string
  emailPlaceholder?: string
}

export const StaffSignUpEmailPage = ({
  initialEmail,
  onVerified,
  onLogin,
  description,
  emailPlaceholder,
}: StaffSignUpEmailPageProps) => (
  <StaffSignUpCard onLogin={onLogin} description={description}>
    <EmailVerificationForm
      initialEmail={initialEmail}
      onVerified={onVerified}
      emailPlaceholder={emailPlaceholder}
    />
  </StaffSignUpCard>
)
