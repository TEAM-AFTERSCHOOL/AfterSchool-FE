import { Badge, type BadgeProps } from './Badge'
import { Info } from './Info'

type BlockBase = {
  label?: string
  badge?: BadgeProps
}

export type BlockProps = BlockBase &
  (
    | { text: string; subText: string; info?: never }
    | { info: string; text?: never; subText?: never }
  )

export const Block = (props: BlockProps) => {
  const { label, badge } = props

  const title =
    props.info === undefined ? (
      <p className="text-[24px] leading-[140%] font-bold tracking-[-0.24px] text-text-strong">
        {props.text}
      </p>
    ) : null

  return (
    <div className="rounded-[16px] bg-surface-page p-[20px] flex-1">
      <div className="flex items-center justify-between">
        {label ? <span className="text-[14px] text-text-body">{label}</span> : (title ?? <span />)}
        {badge ? <Badge {...badge} /> : null}
      </div>

      {props.info !== undefined ? (
        <Info text={props.info} />
      ) : (
        <div className={label ? 'mt-[8px]' : undefined}>
          {label ? title : null}
          <p className="text-[14px] leading-[160%] font-normal text-text-sub">{props.subText}</p>
        </div>
      )}
    </div>
  )
}
