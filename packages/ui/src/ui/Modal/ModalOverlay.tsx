import { useEffect, type ReactNode } from 'react'

interface ModalOverlayProps {
  open: boolean
  /** 카드에 붙일 읽기 이름입니다. */
  label: string
  onClose: () => void
  children: ReactNode
}

/** 모달 공통 껍데기입니다. 어두운 배경, Esc, 바깥 클릭, 뒤 페이지 스크롤 막기를 맡습니다. */
export const ModalOverlay = ({ open, label, onClose, children }: ModalOverlayProps) => {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-[24px] backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        // 카드 안을 눌렀을 때는 닫히지 않게 바깥으로 올라가는 클릭을 막습니다.
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}
