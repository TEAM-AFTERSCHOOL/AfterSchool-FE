import { useState } from 'react'
import { Chip } from '../Chip/Chip'
import type { ChipListProps } from './ChipList.types'

export const ChipList = ({ items, title, selected, onChange }: ChipListProps) => {
  const [internal, setInternal] = useState(items[0])
  const current = selected ?? internal

  return (
    <div className="flex items-center gap-[12px]">
      <div className="text-text-body text-[16px]">{title}</div>
      <div className="flex gap-[8px]">
        {items.map((item) => (
          <Chip
            key={item}
            text={item}
            selected={current === item}
            onClick={() => {
              setInternal(item)
              onChange?.(item)
            }}
          />
        ))}
      </div>{' '}
    </div>
  )
}
