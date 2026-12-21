import { useState } from 'react'
import { Chip } from '../Chip/Chip'
import type { ChipListProps } from './ChipList.types'

export const ChipList = ({ items, title }: ChipListProps) => {
  const [selected, setSelected] = useState(items[0])

  return (
    <div className="flex items-center gap-[12px]">
      <div className="text-text-body text-[16px]">{title}</div>
      <div className="flex gap-[8px]">
        {items.map((item) => (
          <Chip
            key={item}
            text={item}
            selected={selected === item}
            onClick={() => setSelected(item)}
          />
        ))}
      </div>{' '}
    </div>
  )
}
