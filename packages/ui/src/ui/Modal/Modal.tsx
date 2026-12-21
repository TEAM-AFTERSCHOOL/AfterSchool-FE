import { useEffect } from 'react'
import type { ModalProps } from './Modal.types'

const CONFIRM_TONE = {
  danger: 'bg-status-error-soft border-line-error text-status-error',
  brand: 'bg-brand-base border-brand-base text-text-on-brand',
}

export const Modal = ({
  open,
  title,
  description,
  confirmText,
  cancelText = '닫기',
  onConfirm,
  onClose,
  tone = 'danger',
}: ModalProps) => {
  // 모달이 떠 있는 동안 Esc 로 닫고, 뒤 페이지는 스크롤되지 않게 막습니다.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-[24px] backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        // 카드 안을 눌렀을 때는 닫히지 않게 바깥으로 올라가는 클릭을 막습니다.
        onClick={(event) => event.stopPropagation()}
        className="bg-surface-page flex w-[520px] flex-col items-center gap-[10px] rounded-[16px] p-[24px]"
      >
        <button
          type="button"
          aria-label="닫기"
          onClick={onClose}
          className="text-text-sub hover:text-text-body cursor-pointer self-end"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path
              d="M5 5L15 15M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="flex flex-col items-center gap-[8px]">
          <h2 className="text-text-strong text-center text-[32px] leading-[135%] font-bold tracking-[-0.32px]">
            {title}
          </h2>
          {description ? (
            <p className="text-text-sub text-center text-[16px] leading-[165%] whitespace-pre-line">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-[54px] flex w-full items-center gap-[24px]">
          <button
            type="button"
            onClick={onClose}
            className="bg-button-tertiary-bg text-text-strong h-[56px] flex-1 cursor-pointer rounded-[12px] border border-gray-300 text-[20px] font-bold"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`h-[56px] flex-1 cursor-pointer rounded-[12px] border text-[20px] font-bold ${CONFIRM_TONE[tone]}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
