import type { AlertProps } from './Alert.types'
import { FEEDBACK_STYLE } from '../feedbackStyles'
import { FEEDBACK_ROLE } from '../feedbackRoles'

export const Alert = ({ type = 'neutral', message, className = '' }: AlertProps) => (
  <div
    role={FEEDBACK_ROLE[type]}
    aria-atomic="true"
    className={`flex min-h-[72px] w-full items-center justify-center gap-[6px] rounded-[12px] border p-[24px] ${FEEDBACK_STYLE[type]} ${className}`}
  >
    <img
      src={`/toast/${type}.svg`}
      alt=""
      draggable={false}
      className="size-[19px] shrink-0"
    />
    <span className="min-w-0 text-center text-[16px] leading-[140%] font-bold break-words">
      {message}
    </span>
  </div>
)
