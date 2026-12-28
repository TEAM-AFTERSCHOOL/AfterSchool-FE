import { Fragment } from 'react'

const VALUES = [1, 2, 3, 4, 5]

/** 양 끝에만 말로 적어줍니다. */
const EDGE_LABEL: Record<number, string> = {
  1: '매우 불만족',
  5: '매우 만족',
}

interface ScaleAnswerProps {
  picked?: number
  onPick: (value: number) => void
}

/** 1 부터 5 까지 점수를 하나 고르는 칸입니다. */
export const ScaleAnswer = ({ picked, onPick }: ScaleAnswerProps) => (
  <div className="flex items-start justify-between" role="radiogroup">
    {VALUES.map((value, index) => (
      <Fragment key={value}>
        {index > 0 ? (
          <div
            aria-hidden="true"
            className={`mt-[36px] h-[2px] flex-1 -translate-y-1/2 ${
              picked !== undefined && value <= picked
                ? 'bg-brand-base'
                : 'bg-[repeating-linear-gradient(90deg,var(--color-line-strong)_0_6px,transparent_6px_12px)]'
            }`}
          />
        ) : null}

        <div className="flex w-[72px] shrink-0 flex-col items-center gap-[16px]">
          <button
            type="button"
            role="radio"
            aria-checked={picked === value}
            onClick={() => onPick(value)}
            className={`flex h-[72px] w-[72px] cursor-pointer items-center justify-center rounded-full border text-[24px] leading-[140%] font-bold ${
              picked !== undefined && value <= picked ? 'border-brand-base' : 'border-line-strong'
            } ${
              picked === value
                ? 'bg-brand-base text-text-on-brand'
                : picked !== undefined && value < picked
                  ? 'bg-brand-soft text-text-strong'
                  : 'bg-surface-page text-text-strong'
            }`}
          >
            {value}
          </button>

          {EDGE_LABEL[value] ? (
            <span className="text-text-sub text-[16px] leading-[160%] whitespace-nowrap">
              {EDGE_LABEL[value]}
            </span>
          ) : null}
        </div>
      </Fragment>
    ))}
  </div>
)
