import type {
  CourseFormButtonProps,
  CourseFormButtonSize,
  CourseFormButtonVariant,
} from './CourseFormButton.types'

const variantClassNames: Record<CourseFormButtonVariant, string> = {
  primary:
    'bg-button-primary-bg text-button-primary-fg hover:bg-brand-hover active:bg-brand-pressed',
  secondary:
    'bg-button-secondary-bg text-button-secondary-fg hover:bg-brand-soft-hover active:bg-brand-soft-pressed',
  tertiary:
    'border border-button-tertiary-stroke bg-button-tertiary-bg text-button-tertiary-fg hover:bg-surface-hover active:bg-surface-pressed',
}

const sizeClassNames: Record<CourseFormButtonSize, string> = {
  l: 'h-[56px] rounded-[12px] px-[28px] text-[18px]',
  m: 'h-[48px] rounded-[12px] px-[24px] text-[16px]',
  s: 'h-[40px] rounded-[8px] px-[16px] text-[14px]',
}

/** 강좌 등록·수정 폼에서 사용하는 Figma 기준 액션 버튼입니다. */
export const CourseFormButton = ({
  label = '신청하기',
  variant = 'primary',
  size = 'l',
  leadingIcon,
  trailingIcon,
  disabled,
  className,
  ...props
}: CourseFormButtonProps) => (
  <button
    type="button"
    disabled={disabled}
    className={`disabled:border-line-default disabled:bg-surface-muted disabled:text-text-disabled inline-flex items-center justify-center gap-[8px] leading-[130%] font-bold transition-colors disabled:cursor-not-allowed ${variantClassNames[variant]} ${sizeClassNames[size]} ${className ?? ''}`}
    {...props}
  >
    {leadingIcon ? (
      <span className="flex size-[20px] shrink-0 items-center justify-center">{leadingIcon}</span>
    ) : null}
    <span>{label}</span>
    {trailingIcon ? (
      <span className="flex size-[20px] shrink-0 items-center justify-center">{trailingIcon}</span>
    ) : null}
  </button>
)
