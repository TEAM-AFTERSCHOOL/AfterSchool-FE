import { useRef, useState } from 'react'
import type { InputProps } from './Input.types'

const messageClassNames = {
  none: 'text-text-sub',
  info: 'text-status-info',
  error: 'text-status-error',
  success: 'text-status-success',
} as const

/** 강좌명, 강사명 등 한 줄의 텍스트를 입력받는 폼 필드입니다. */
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
  value,
  defaultValue,
  onChange,
  disabled,
  className,
  ...props
}: InputProps) => {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const isDisabled = disabled || state === 'disabled'
  const inputType = passwordToggle && !passwordVisible ? 'password' : 'text'
  const fieldClassName = `w-full rounded-[12px] bg-surface-muted px-[16px] text-[16px] leading-[165%] text-text-body outline-none placeholder:text-text-sub focus:ring-2 focus:ring-line-focus disabled:cursor-not-allowed disabled:text-text-disabled ${leadingIcon ? 'pl-[44px]' : ''} ${className ?? ''}`
  const clear = () => {
    const input = inputRef.current
    if (!input?.value) return

    // 브라우저의 setter를 사용해야 React가 실제 input 이벤트에서 값 변경을 감지합니다.
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setValue?.call(input, '')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  return (
    <label className="flex w-full flex-col items-start gap-[8px]">
      {showLabel && label ? (
        <span className="text-text-strong text-[16px] leading-[130%] font-bold">{label}</span>
      ) : null}
      <div className="relative flex w-full items-center">
        {leadingIcon ? (
          <span className="absolute left-[16px] z-10 size-[20px]">{leadingIcon}</span>
        ) : null}
        <input
          {...props}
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
            aria-label="비밀번호 보기"
            disabled={isDisabled}
            onClick={() => setPasswordVisible((visible) => !visible)}
            className="absolute right-[12px] z-10 size-[20px]"
          >
            {passwordIcon ?? '◉'}
          </button>
        ) : null}
      </div>
      {showHelper ? (
        <span className={`text-[14px] leading-[160%] ${messageClassNames[status]}`}>{message}</span>
      ) : null}
    </label>
  )
}
