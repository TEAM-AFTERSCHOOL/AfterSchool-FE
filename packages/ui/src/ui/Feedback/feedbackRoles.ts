import type { FeedbackType } from './Feedback.types'

export const FEEDBACK_ROLE: Record<FeedbackType, 'alert' | 'status'> = {
  success: 'status',
  warning: 'alert',
  info: 'status',
  error: 'alert',
  neutral: 'status',
}
