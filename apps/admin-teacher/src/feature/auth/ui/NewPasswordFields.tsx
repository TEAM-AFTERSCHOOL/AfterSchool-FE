import { Input } from '@afterschool/ui'
import { isPasswordValid, PASSWORD_GUIDE } from '../model/password'

interface NewPasswordFieldsProps {
  password: string
  confirmation: string
  onPasswordChange: (value: string) => void
  onConfirmationChange: (value: string) => void
  newPassword?: boolean
}

export const NewPasswordFields = ({
  password,
  confirmation,
  onPasswordChange,
  onConfirmationChange,
  newPassword = false,
}: NewPasswordFieldsProps) => {
  const passwordError = password.length > 0 && !isPasswordValid(password)
  const confirmationError = confirmation.length > 0 && password !== confirmation

  return (
    <div className="flex flex-col gap-3">
      <Input
        label="비밀번호"
        name="password"
        placeholder={newPassword ? '새 비밀번호를 입력해주세요' : '비밀번호를 입력해 주세요'}
        autoComplete="new-password"
        passwordToggle
        value={password}
        maxLength={20}
        onChange={(event) => onPasswordChange(event.target.value)}
        showHelper={false}
        status={passwordError ? 'error' : 'none'}
        required
      />
      <Input
        label="비밀번호 확인"
        aria-label="비밀번호 확인"
        name="passwordConfirmation"
        showLabel={false}
        placeholder={
          newPassword ? '새 비밀번호를 한 번 더 입력해주세요' : '비밀번호를 한 번 더 입력해주세요'
        }
        autoComplete="new-password"
        passwordToggle
        value={confirmation}
        onChange={(event) => onConfirmationChange(event.target.value)}
        maxLength={20}
        status={confirmationError || passwordError ? 'error' : 'none'}
        message={confirmationError ? '비밀번호가 일치하지 않습니다.' : PASSWORD_GUIDE}
        required
      />
    </div>
  )
}
