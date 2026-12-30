import type { FeedbackBaseProps, FeedbackType } from '../Feedback.types'

export type ToastType = Exclude<FeedbackType, 'neutral'>

export interface ToastProps extends FeedbackBaseProps {
  type: ToastType
}
