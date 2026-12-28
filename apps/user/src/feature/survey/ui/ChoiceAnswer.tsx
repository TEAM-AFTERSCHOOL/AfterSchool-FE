interface ChoiceAnswerProps {
  choices: string[]
  /** 고른 보기 번호입니다. */
  picked: number[]
  /** 여러 개 고를 수 있으면 true 입니다. */
  multiple: boolean
  /** 누른 보기 번호를 올려보냅니다. 토글은 위에서 처리합니다. */
  onToggle: (index: number) => void
}

/** 동그라미(하나만) 와 네모(여러 개) 보기 목록입니다. */
export const ChoiceAnswer = ({ choices, picked, multiple, onToggle }: ChoiceAnswerProps) => {
  return (
    <div className="flex flex-col gap-[12px]" role={multiple ? 'group' : 'radiogroup'}>
      {choices.map((choice, index) => {
        const checked = picked.includes(index)
        return (
          <button
            key={index}
            type="button"
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={checked}
            onClick={() => onToggle(index)}
            className={`flex cursor-pointer items-center gap-[12px] rounded-[12px] border px-[24px] py-[18px] text-left ${
              checked ? 'border-brand-base bg-brand-subtle' : 'border-line-strong bg-surface-page'
            }`}
          >
            <span
              className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center border ${
                multiple ? 'rounded-[4px]' : 'rounded-full'
              } ${checked ? 'bg-brand-base border-brand-base' : 'bg-surface-page border-line-strong'}`}
            >
              {/* 고른 표시는 시안에 없어서 다른 화면과 같은 남색으로 맞췄습니다. */}
              {checked && multiple ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M3 7.5L5.8 10L11 4"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
              {checked && !multiple ? (
                <span className="bg-surface-page h-[8px] w-[8px] rounded-full" />
              ) : null}
            </span>

            <span className="text-text-body text-[16px] leading-[140%]">{choice}</span>
          </button>
        )
      })}
    </div>
  )
}
