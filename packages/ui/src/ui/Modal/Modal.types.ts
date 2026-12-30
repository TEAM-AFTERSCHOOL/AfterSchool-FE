export interface ModalProps {
  open: boolean
  title: string
  /** 줄바꿈이 필요하면 \n 을 넣어주세요. */
  description?: string
  confirmText: string
  cancelText?: string
  onConfirm: () => void
  onClose: () => void
  /** danger 는 확인 버튼을 빨간색으로 보여줍니다. */
  tone?: 'danger' | 'brand'
  /** wide는 너비를 늘리고 버튼 위 여백을 줄입니다. */
  size?: 'default' | 'wide'
}
