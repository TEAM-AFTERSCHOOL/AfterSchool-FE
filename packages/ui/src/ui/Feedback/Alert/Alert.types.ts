import type { FeedbackBaseProps, FeedbackType } from '../Feedback.types'

export type AlertType = FeedbackType

export interface AlertProps extends FeedbackBaseProps {
  type?: AlertType
}
