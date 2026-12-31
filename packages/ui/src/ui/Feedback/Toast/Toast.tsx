import { useEffect, useRef, useState } from 'react'
import type { ToastProps } from './Toast.types'
import { FEEDBACK_STYLE } from '../feedbackStyles'
import { FEEDBACK_ROLE } from '../feedbackRoles'

const ToastContent = ({ type, message, className = '', onDismiss }: ToastProps) => {
  const [visible, setVisible] = useState(true)
  const onDismissRef = useRef(onDismiss)

  useEffect(() => {
    onDismissRef.current = onDismiss
  }, [onDismiss])

  useEffect(() => {
    // 공용 애니메이션의 표시 3초 + 퇴장 0.3초가 끝난 뒤 제거합니다.
    const timer = window.setTimeout(() => {
      setVisible(false)
      onDismissRef.current?.()
    }, 3300)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      role={FEEDBACK_ROLE[type]}
      aria-atomic="true"
      className={`motion-safe:animate-toast-pop inline-flex min-h-[40px] w-fit max-w-full items-center gap-[6px] rounded-full border py-[8px] pr-[20px] pl-[16px] ${FEEDBACK_STYLE[type]} ${className}`}
    >
      <img src={`/toast/${type}.svg`} alt="" draggable={false} className="h-[19px] w-[19px]" />
      <span className="min-w-0 text-[16px] leading-[140%] font-bold break-words">{message}</span>
    </div>
  )
}
export const Toast = (props: ToastProps) => (
  <ToastContent key={JSON.stringify([props.type, props.message])} {...props} />
)
