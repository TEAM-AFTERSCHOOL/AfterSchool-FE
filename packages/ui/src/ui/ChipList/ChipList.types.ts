export interface ChipListProps {
  items: string[]
  title: string
  /** 넘기면 그 값이 선택됩니다. 안 넘기면 예전처럼 내부 상태로 동작합니다. */
  selected?: string
  onChange?: (item: string) => void
}
