import { AuthCard } from '@afterschool/ui'
import type { ReactNode } from 'react'

interface StaffSignUpCardProps {
  children: ReactNode
  onLogin: () => void
  onBack?: () => void
  description: string
}

export const StaffSignUpCard = ({
  children,
  onLogin,
  onBack,
  description,
}: StaffSignUpCardProps) => (
  <AuthCard
    title={
      <>
        애프터스쿨과
        <br />
        함께 시작해보세요!
      </>
    }
    description={description}
    onBack={onBack}
  >
    {children}
    <div className="text-text-sub mt-3 flex flex-wrap items-center justify-center gap-1 text-[12px] leading-[160%]">
      <span>계정이 있으신가요?</span>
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
