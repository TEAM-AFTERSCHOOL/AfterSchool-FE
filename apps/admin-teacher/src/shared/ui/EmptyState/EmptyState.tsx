import type { EmptyStateProps } from './EmptyState.types'

/** 목록에 표시할 데이터가 없을 때 안내 문구를 가운데에 표시합니다. */
export const EmptyState = ({ message, className, ...props }: EmptyStateProps) => (
  <div
    {...props}
    className={`text-text-disabled flex min-h-[140px] items-center justify-center text-center text-[16px] leading-[165%] ${className ?? ''}`}
  >
    {message}
  </div>
)
