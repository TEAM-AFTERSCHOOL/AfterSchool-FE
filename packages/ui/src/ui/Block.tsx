import { Badge, type BadgeProps } from './Badge'
import { Info } from './Info'

type BlockBase = {
  /** 좌측 상단 라벨(예: '월요일 강좌'). */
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

  // title/m
  const title =
    props.info === undefined ? (
      <p className="text-[24px] leading-[140%] font-bold tracking-[-0.24px] text-text-strong">
        {props.text}
      </p>
    ) : null

  return (
    <div className="rounded-[16px] bg-surface-page px-[40px] py-[32px]">
      {/* 라벨이 없고 강좌가 있으면 제목이 이 줄로 올라와 뱃지와 양끝 정렬됩니다. */}
      <div className="flex items-center justify-between">
        {label ? <span className="text-[14px] text-text-body">{label}</span> : (title ?? <span />)}
        {badge ? <Badge {...badge} /> : null}
      </div>

      {props.info !== undefined ? (
        <Info text={props.info} />
      ) : (
        /* 제목과 보조 문구는 한 덩어리로, 사이 간격 없이 붙입니다. */
        <div className={label ? 'mt-[8px]' : undefined}>
          {label ? title : null}
          {/* body/s */}
          <p className="text-[14px] leading-[160%] font-normal text-text-sub">{props.subText}</p>
        </div>
      )}
    </div>
  )
}
