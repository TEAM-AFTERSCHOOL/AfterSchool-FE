import type { ToastProps } from './Toast.types'
import { FEEDBACK_STYLE } from '../feedbackStyles'
import { FEEDBACK_ROLE } from '../feedbackRoles'

export const Toast = ({ type, message, className = '' }: ToastProps) => (
  <div
    role={FEEDBACK_ROLE[type]}
    aria-atomic="true"
    className={`inline-flex min-h-[40px] w-fit max-w-full items-center gap-[6px] rounded-full border py-[8px] pr-[20px] pl-[16px] ${FEEDBACK_STYLE[type]} ${className}`}
  >
    <img src={`/toast/${type}.svg`} alt="" draggable={false} className="h-[19px] w-[19px]" />
    <span className="min-w-0 text-[16px] leading-[140%] font-bold break-words">{message}</span>
  </div>
)
