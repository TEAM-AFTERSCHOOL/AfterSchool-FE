import { useId, useRef, useState } from 'react'
import type { InputProps } from './Input.types'

const messageClassNames = {
  none: 'text-text-sub',
  info: 'text-status-info',
  error: 'text-status-error',
  success: 'text-status-success',
} as const

/** 한 줄의 텍스트 또는 비밀번호를 입력받는 공용 폼 필드입니다. */
export const Input = ({
  label,
  message = '안내 문구를 입력해 주세요',
  status = 'none',
  state = 'default',
  showLabel = true,
  showHelper = true,
  clearButton = false,
  passwordToggle = false,
  leadingIcon,
  clearIcon,
  passwordIcon,
  action,
  value,
  defaultValue,
  onChange,
  disabled,
  type = 'text',
  className,
  id,
  'aria-describedby': describedBy,
  ...props
}: InputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const helperId = `${inputId}-helper`
  const [passwordVisible, setPasswordVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const isDisabled = disabled || state === 'disabled'
  const inputType = passwordToggle ? (passwordVisible ? 'text' : 'password') : type
  const fieldClassName = `w-full rounded-[12px] bg-surface-muted px-[16px] text-[16px] leading-[165%] text-text-body outline-none placeholder:text-text-sub focus:ring-2 ${status === 'error' ? 'ring-1 ring-line-error focus:ring-line-error' : 'focus:ring-line-focus'} disabled:cursor-not-allowed disabled:text-text-disabled ${leadingIcon ? 'pl-[44px]' : ''} ${className ?? ''}`
  const clear = () => {
    const input = inputRef.current
    if (!input?.value) return

    // 브라우저의 setter를 사용해야 React가 실제 input 이벤트에서 값 변경을 감지합니다.
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setValue?.call(input, '')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  return (
    <div className="flex w-full flex-col items-start gap-[8px]">
      {showLabel && label ? (
        <label
          htmlFor={inputId}
          className={`text-[16px] leading-[130%] font-bold ${isDisabled ? 'text-text-disabled' : 'text-text-strong'}`}
        >
          {label}
        </label>
      ) : null}
      <div className="flex w-full items-center gap-3">
        <div className="relative flex min-w-0 flex-1 items-center">
          {leadingIcon ? (
            <span className="absolute left-[16px] z-10 size-[20px]">{leadingIcon}</span>
          ) : null}
          <input
            {...props}
            id={inputId}
            aria-invalid={status === 'error' || props['aria-invalid']}
            aria-describedby={
              [describedBy, showHelper ? helperId : undefined].filter(Boolean).join(' ') ||
              undefined
            }
            ref={inputRef}
            type={inputType}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            disabled={isDisabled}
            className={`${fieldClassName} h-[48px] py-[12px] ${clearButton && passwordToggle ? 'pr-[64px]' : clearButton || passwordToggle ? 'pr-[36px]' : ''}`}
          />
          {clearButton ? (
            <button
              type="button"
              aria-label="입력 내용 지우기"
              disabled={isDisabled}
              onClick={clear}
              className={`absolute z-10 size-[20px] ${passwordToggle ? 'right-[40px]' : 'right-[12px]'}`}
            >
              {clearIcon ?? '×'}
            </button>
          ) : null}
          {passwordToggle ? (
            <button
              type="button"
              aria-label={passwordVisible ? '비밀번호 숨기기' : '비밀번호 보기'}
              disabled={isDisabled}
              onClick={() => setPasswordVisible((visible) => !visible)}
              className="text-text-sub absolute right-[12px] z-10 flex size-[20px] items-center justify-center"
            >
              {passwordIcon ?? (
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {passwordVisible ? (
                    <>
                      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="2.5" />
                    </>
                  ) : (
                    <>
                      <path d="m3 3 18 18M10.5 6.1A11 11 0 0 1 12 6c6.5 0 10 6 10 6a15 15 0 0 1-2.7 3.3M6.1 6.1A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4.2-.8M10.2 10.2a2.5 2.5 0 0 0 3.6 3.6" />
                    </>
                  )}
                </svg>
              )}
            </button>
          ) : null}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {showHelper ? (
        <span
          id={helperId}
          role={status === 'error' ? 'alert' : undefined}
          className={`text-[14px] leading-[160%] ${messageClassNames[status]}`}
        >
          {message}
        </span>
      ) : null}
    </div>
  )
}
