export type FeedbackType = 'success' | 'warning' | 'info' | 'error' | 'neutral'

export interface FeedbackBaseProps {
  message: string
  className?: string
}
