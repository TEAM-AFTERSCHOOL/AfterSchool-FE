import { AuthCard, Button, Input } from '@afterschool/ui'
import { useState } from 'react'

export const StudentLoginPage = () => {
  const [studentNumber, setStudentNumber] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const canLogin = Boolean(studentNumber.trim() && name.trim() && password)

  return (
    <AuthCard
      title={
        <>
          애프터스쿨에
          <br />
          오신 것을 환영해요!
        </>
      }
      description="대덕소프트웨어마이스터고 방과후 온라인 신청 서비스예요."
    >
      <form className="flex flex-col" onSubmit={(event) => event.preventDefault()}>
        <div className="flex flex-col gap-5">
          <Input
            label="학번"
            name="studentNumber"
            placeholder="예: 2415"
            inputMode="numeric"
            pattern="[0-9]+"
            autoComplete="username"
            value={studentNumber}
            onChange={(event) => setStudentNumber(event.target.value.replace(/\D/g, ''))}
            showHelper={false}
            required
          />
          <Input
            label="이름"
            name="name"
            placeholder="예: 최하은"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            showHelper={false}
            required
          />
          <Input
            label="비밀번호"
            name="password"
            placeholder="비밀번호를 입력해주세요"
            message="발급받은 비밀번호를 입력해주세요."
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
        </div>
      </form>
    </AuthCard>
  )
}
