import { AuthCard, Button, Input } from '@afterschool/ui'
import { useState } from 'react'

export interface StaffLoginPageProps {
  onSignUp?: () => void
  onResetPassword?: () => void
  description: string
  passwordHint?: string
}

export const StaffLoginPage = ({
  onSignUp,
  onResetPassword,
  description,
  passwordHint,
}: StaffLoginPageProps) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const canLogin = Boolean(email.trim() && password)

  return (
    <AuthCard
      title={
        <>
          애프터스쿨에
          <br />
          다시 오신 것을 환영해요!
        </>
      }
      description={description}
    >
      <form className="flex flex-col" onSubmit={(event) => event.preventDefault()}>
        <div className="flex flex-col gap-5">
          <Input
            label="이메일"
            name="email"
            type="email"
            inputMode="email"
            placeholder="이메일을 입력해 주세요"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            showHelper={false}
            required
          />
          <Input
            label="비밀번호"
            name="password"
            placeholder="비밀번호를 입력해주세요"
            message={passwordHint}
            showHelper={Boolean(passwordHint)}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            passwordToggle
            required
          />
        </div>

        <div className="mt-10 flex flex-col">
          <Button
            text="로그인하기"
            type="submit"
            disabled={!canLogin}
            backgroundColor={canLogin ? 'bg-brand-base hover:bg-brand-hover' : 'bg-surface-muted'}
            fontColor={canLogin ? 'text-text-on-brand' : 'text-text-disabled'}
            bold={canLogin}
          />
          <div className="text-text-sub mt-3 flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-[12px] leading-[160%]">
            <span>계정이 없으신가요?</span>
            <button
              type="button"
              disabled={!onSignUp}
              onClick={onSignUp}
              className="text-brand-base cursor-pointer underline underline-offset-2 disabled:cursor-default"
            >
              회원가입
            </button>
            <button
              type="button"
              disabled={!onResetPassword}
              onClick={onResetPassword}
              className="text-brand-base ml-4 cursor-pointer underline underline-offset-2 disabled:cursor-default"
            >
              비밀번호 재설정
            </button>
          </div>
        </div>
      </form>
    </AuthCard>
  )
}
