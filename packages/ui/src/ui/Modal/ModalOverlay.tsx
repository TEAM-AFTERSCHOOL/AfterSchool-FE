import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'

interface ModalOverlayProps {
  open: boolean
  /** 카드에 붙일 읽기 이름입니다. */
  label: string
  onClose: () => void
  children: ReactNode
}

const keepTabInside = (event: KeyboardEvent<HTMLDialogElement>) => {
  if (event.key !== 'Tab') return

  const tabStops = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>(
      'button, a[href], input, select, textarea, [tabindex]',
    ),
  ).filter(
    (element) =>
      element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0,
  )
  const first = tabStops[0]
  const last = tabStops.at(-1)

  if (!first || !last) {
    event.preventDefault()
    return
  }

  const active = document.activeElement
  if (event.shiftKey && active === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

export const ModalOverlay = ({ open, label, onClose, children }: ModalOverlayProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    const overflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = overflow
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className="fixed inset-0 m-auto max-h-[calc(100%-48px)] max-w-[calc(100%-48px)] overflow-auto bg-transparent outline-none backdrop:bg-black/45 backdrop:backdrop-blur-[2px]"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={keepTabInside}
    >
      {open ? children : null}
    </dialog>
  )
}
