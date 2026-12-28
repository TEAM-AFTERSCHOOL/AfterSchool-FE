import { useEffect, useRef } from 'react'
import { ModalOverlay } from '@afterschool/ui'

interface NoticeModalProps {
  open: boolean
  title: string
  /** 줄바꿈이 필요하면 \n 을 넣어주세요. */
  description?: string
  /** 넘기면 그 시간(ms) 뒤에 저절로 닫힙니다. 안 넘기면 누를 때까지 떠 있습니다. */
  autoCloseMs?: number
  onClose: () => void
}

/**
 * 읽고 넘어가기만 하는 안내 팝업입니다.
 * 고를 것이 없어서 버튼도 닫기 X 도 없고, 바깥을 누르거나 Esc 로 닫습니다.
 */
export const NoticeModal = ({
  open,
  title,
  description,
  autoCloseMs,
  onClose,
}: NoticeModalProps) => {
  // 부모가 onClose 를 매번 새로 만들어도 타이머가 처음부터 다시 돌지 않게 ref 로 잡아둡니다.
  const closeRef = useRef(onClose)

  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open || !autoCloseMs) return

    const timer = setTimeout(() => closeRef.current(), autoCloseMs)
    return () => clearTimeout(timer)
  }, [open, autoCloseMs])

  return (
    <ModalOverlay open={open} label={title} onClose={onClose}>
      <div className="bg-surface-page flex w-[480px] flex-col items-center gap-[8px] rounded-[16px] px-[24px] py-[24px]">
        <h2 className="text-text-strong text-center text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
          {title}
        </h2>
        {description ? (
          <p className="text-text-sub text-center text-[16px] leading-[165%] whitespace-pre-line">
            {description}
          </p>
        ) : null}
      </div>
    </ModalOverlay>
  )
}
