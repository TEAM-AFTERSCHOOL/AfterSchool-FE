import { useState } from 'react'
import { PasswordResetEmailPage } from './PasswordResetEmailPage'
import { PasswordResetNewPasswordPage } from './PasswordResetNewPasswordPage'

interface PasswordResetFlowProps {
  onLogin: () => void
}

/** 교사와 어드민이 동일하게 이용하는 비밀번호 재설정 화면 흐름입니다. */
export const PasswordResetFlow = ({ onLogin }: PasswordResetFlowProps) => {
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'email' | 'password'>('email')

  if (step === 'email') {
    return (
      <PasswordResetEmailPage
        initialEmail={email}
        onLogin={onLogin}
        onVerified={(verifiedEmail) => {
          setEmail(verifiedEmail)
          setStep('password')
        }}
      />
    )
  }

  return (
    <PasswordResetNewPasswordPage
      email={email}
      onBack={() => setStep('email')}
      onComplete={onLogin}
    />
  )
}
