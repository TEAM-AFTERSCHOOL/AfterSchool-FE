import { AuthCard, Button, Input } from '@afterschool/ui'
import { useState } from 'react'
import { isPasswordValid } from '../model/password'
import { NewPasswordFields } from './NewPasswordFields'

interface PasswordResetNewPasswordPageProps {
  email: string
  onBack: () => void
  onComplete: () => void
}

export const PasswordResetNewPasswordPage = ({
  email,
  onBack,
  onComplete,
}: PasswordResetNewPasswordPageProps) => {
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const canReset = isPasswordValid(password) && password === confirmation

  return (
    <AuthCard
      title="새로운 비밀번호를 생성해주세요."
      description="보안을 위해 기존과 다른 새 비밀번호를 입력해주세요."
      onBack={onBack}
    >
      <form
        className="flex flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          if (canReset) onComplete()
        }}
      >
        <div className="flex flex-col gap-5">
          <Input
            label="이메일"
            name="email"
            type="email"
            value={email}
            showHelper={false}
            disabled
          />
          <NewPasswordFields
            password={password}
            confirmation={confirmation}
            onPasswordChange={setPassword}
            onConfirmationChange={setConfirmation}
            newPassword
          />
        </div>

        <div className="mt-10 flex flex-col">
          <Button
            text="비밀번호 재설정하기"
            type="submit"
            disabled={!canReset}
            backgroundColor={canReset ? 'bg-brand-base hover:bg-brand-hover' : 'bg-surface-muted'}
            fontColor={canReset ? 'text-text-on-brand' : 'text-text-disabled'}
            bold={canReset}
          />
        </div>
      </form>
    </AuthCard>
  )
}
