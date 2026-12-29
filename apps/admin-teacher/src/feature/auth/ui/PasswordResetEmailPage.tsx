import { AuthCard } from '@afterschool/ui'
import { EmailVerificationForm } from './EmailVerificationForm'

interface PasswordResetEmailPageProps {
  initialEmail: string
  onVerified: (email: string) => void
  onLogin: () => void
}

export const PasswordResetEmailPage = ({
  initialEmail,
  onVerified,
  onLogin,
}: PasswordResetEmailPageProps) => (
  <AuthCard
    title="비밀번호를 잊으셨나요?"
    description="가입한 학교 이메일을 인증하면 새 비밀번호를 설정할 수 있어요."
    onBack={onLogin}
  >
    <EmailVerificationForm initialEmail={initialEmail} onVerified={onVerified} />
    <div className="text-text-sub mt-3 flex flex-wrap items-center justify-center gap-1 text-[12px] leading-[160%]">
      <span>비밀번호가 기억나시나요?</span>
      <button
        type="button"
        onClick={onLogin}
        className="text-brand-base cursor-pointer underline underline-offset-2"
      >
        로그인
      </button>
    </div>
  </AuthCard>
)
