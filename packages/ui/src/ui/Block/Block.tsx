import { Badge } from '../Badge/Badge'
import type { BlockProps } from './Block.types'
import { Info } from '../Info/Info'

export const Block = (props: BlockProps) => {
  const { label, badge } = props

  const title =
    props.info === undefined ? (
      <p className="text-text-strong text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
        {props.text}
      </p>
    ) : null

  return (
    <div className="bg-surface-page rounded-[16px] p-[20px]">
      <div className="flex items-center justify-between">
        {label ? <span className="text-text-body text-[14px]">{label}</span> : (title ?? <span />)}
        {badge ? <Badge {...badge} /> : null}
      </div>

      {props.info !== undefined ? (
        <Info text={props.info} />
      ) : (
        <div className={label ? 'mt-[8px]' : undefined}>
          {label ? title : null}
          <p className="text-text-sub text-[14px] leading-[160%] font-normal">{props.subText}</p>
        </div>
      )}
    </div>
  )
}
