import type { FeedbackBaseProps, FeedbackType } from '../Feedback.types'

export type ToastType = Exclude<FeedbackType, 'neutral'>

export interface ToastProps extends FeedbackBaseProps {
  type: ToastType
  /** 자동으로 사라진 뒤 호출합니다. */
  onDismiss?: () => void
}
