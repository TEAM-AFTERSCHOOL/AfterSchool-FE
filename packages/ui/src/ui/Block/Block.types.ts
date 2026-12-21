import type { BadgeProps } from '../Badge/Badge.types.ts'

type BlockBase = {
  label?: string
  badge?: BadgeProps
}

export type BlockProps = BlockBase &
  (
    | { text: string; subText: string; info?: never }
    | { info: string; text?: never; subText?: never }
  )
