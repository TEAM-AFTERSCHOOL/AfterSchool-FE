import { Button, Input } from '@afterschool/ui'
import { useState } from 'react'
import { isPasswordValid } from '../model/password'
import { NewPasswordFields } from './NewPasswordFields'
import { StaffSignUpCard } from './StaffSignUpCard'

interface StaffSignUpInfoPageProps {
  onBack: () => void
  onLogin: () => void
  onComplete: () => void
  description: string
  namePlaceholder?: string
}

export const StaffSignUpInfoPage = ({
  onBack,
  onLogin,
  onComplete,
  description,
  namePlaceholder = '예: 최하은',
}: StaffSignUpInfoPageProps) => {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [roleCode, setRoleCode] = useState('')

  const passwordValid = isPasswordValid(password)
  const passwordsMatch = password === confirmation
  const canSignUp = Boolean(name.trim() && passwordValid && passwordsMatch && roleCode.trim())

  return (
    <StaffSignUpCard onLogin={onLogin} onBack={onBack} description={description}>
      <form
        className="flex flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          if (canSignUp) onComplete()
        }}
      >
        <div className="flex flex-col gap-5">
          <Input
            label="이름"
            name="name"
            placeholder={namePlaceholder}
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            showHelper={false}
            required
          />
          <NewPasswordFields
            password={password}
            confirmation={confirmation}
            onPasswordChange={setPassword}
            onConfirmationChange={setConfirmation}
          />
          <Input
            label="권한 코드"
            name="roleCode"
            placeholder="권한 코드를 입력해주세요"
            message="관리자에게 발급받은 권한 코드를 입력해주세요."
            value={roleCode}
            onChange={(event) => setRoleCode(event.target.value)}
            autoComplete="off"
            required
          />
        </div>

        <div className="mt-10 flex flex-col">
          <Button
            text="회원가입하기"
            type="submit"
            disabled={!canSignUp}
            backgroundColor={canSignUp ? 'bg-brand-base hover:bg-brand-hover' : 'bg-surface-muted'}
            fontColor={canSignUp ? 'text-text-on-brand' : 'text-text-disabled'}
            bold={canSignUp}
          />
        </div>
      </form>
    </StaffSignUpCard>
  )
}
