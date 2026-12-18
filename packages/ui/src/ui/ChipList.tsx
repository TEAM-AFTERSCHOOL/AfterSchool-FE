import { useState } from 'react'
import { Chip } from './Chip'

export interface ChipListProps {
  items: string[]
  title: string
}

export const ChipList = ({ items, title }: ChipListProps) => {
  const [selected, setSelected] = useState(items[0])

  return (
    <div className="flex gap-[12px] items-center">
      <div className="text-[16px] text-text-body">{title}</div>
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
