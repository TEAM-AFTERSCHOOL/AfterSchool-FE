import { Button, Input } from '@afterschool/ui'
import { useState } from 'react'

// 퍼블리싱 전용 검증 코드. 이메일 발송 및 검증 API 연동 시 제거합니다.
const DEMO_VERIFICATION_CODE = '123456'
const SCHOOL_EMAIL_PATTERN = /^[^\s@]+@dsm\.hs\.kr$/i

interface EmailVerificationFormProps {
  initialEmail: string
  onVerified: (email: string) => void
  emailPlaceholder?: string
}

export const EmailVerificationForm = ({
  initialEmail,
  onVerified,
  emailPlaceholder = '예: example@dsm.hs.kr',
}: EmailVerificationFormProps) => {
  const [email, setEmail] = useState(initialEmail)
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [codeError, setCodeError] = useState(false)

  const canSend = SCHOOL_EMAIL_PATTERN.test(email.trim())
  const canVerify = sent && code.length === 6
  const highlightSend = canSend && (!sent || code.length > 0)

  const sendCode = () => {
    if (!canSend) return
    setSent(true)
    setCode('')
    setCodeError(false)
  }

  const verifyCode = () => {
    if (!canVerify) return
    if (code !== DEMO_VERIFICATION_CODE) {
      setCodeError(true)
      return
    }
    onVerified(email.trim())
  }

  return (
    <form
      className="flex flex-col"
      onSubmit={(event) => {
        event.preventDefault()
        verifyCode()
      }}
    >
      <div className="flex flex-col gap-3">
        <Input
          label="이메일"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={emailPlaceholder}
          message="학교 공식 이메일을 입력해주세요."
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setSent(false)
            setCode('')
            setCodeError(false)
          }}
          required
          action={
            <Button
              text={sent ? '재전송' : '이메일 인증'}
              onClick={sendCode}
              disabled={!canSend}
              height={48}
              backgroundColor={
                highlightSend ? 'bg-brand-base hover:bg-brand-hover' : 'bg-surface-muted'
              }
              fontColor={
                highlightSend ? 'text-text-on-brand' : sent ? 'text-text-sub' : 'text-text-disabled'
              }
              bold={highlightSend}
            />
          }
        />

        {sent && (
          <Input
            label="인증번호"
            aria-label="인증번호"
            name="verificationCode"
            showLabel={false}
            showHelper={codeError}
            status={codeError ? 'error' : 'none'}
            message="인증코드가 일치하지 않습니다."
            placeholder="이메일로 전송된 인증번호 6자리를 입력해주세요"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="[0-9]{6}"
            value={code}
            onChange={(event) => {
              setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
              setCodeError(false)
            }}
            required
          />
        )}
      </div>

      <div className="mt-10 flex flex-col">
        <Button
          text="다음 ›"
          type="submit"
          disabled={!canVerify}
          backgroundColor={canVerify ? 'bg-brand-base hover:bg-brand-hover' : 'bg-surface-muted'}
          fontColor={canVerify ? 'text-text-on-brand' : 'text-text-disabled'}
          bold={canVerify}
        />
      </div>
    </form>
  )
}
