export interface ButtonProps {
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  text: string
  backgroundColor: string
  fontColor: string
  icon?: string
  borderColor?: string
  bold?: boolean
  height?: number
  fontSize?: number
  /** 모서리 둥글기입니다. 기본 8px 이고, 큰 버튼은 12px 를 씁니다. */
  radius?: number
  /** 누를 수 없는 버튼입니다. 색은 호출하는 쪽에서 넘겨주세요. */
  disabled?: boolean
}
