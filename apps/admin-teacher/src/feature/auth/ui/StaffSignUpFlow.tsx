import { useState } from 'react'
import { StaffSignUpEmailPage } from './StaffSignUpEmailPage'
import { StaffSignUpInfoPage } from './StaffSignUpInfoPage'

interface StaffSignUpFlowProps {
  onLogin: () => void
  isAdmin: boolean
}

export const StaffSignUpFlow = ({ onLogin, isAdmin }: StaffSignUpFlowProps) => {
  const [step, setStep] = useState<'email' | 'info'>('email')
  const [email, setEmail] = useState('')
  const description = isAdmin
    ? '대덕소프트웨어마이스터고 방과후 관리자 서비스예요.'
    : '강좌 등록부터 출결 확인까지 한 번에 이용해보세요.'

  if (step === 'email') {
    return (
      <StaffSignUpEmailPage
        initialEmail={email}
        onLogin={onLogin}
        description={description}
        emailPlaceholder={isAdmin ? '이메일을 입력해 주세요' : undefined}
        onVerified={(verifiedEmail) => {
          setEmail(verifiedEmail)
          setStep('info')
        }}
      />
    )
  }

  return (
    <StaffSignUpInfoPage
      onBack={() => setStep('email')}
      onLogin={onLogin}
      onComplete={onLogin}
      description={description}
      namePlaceholder={isAdmin ? '이름을 입력해 주세요' : undefined}
    />
  )
}
