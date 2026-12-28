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
    <div className="flex flex-col gap-[16px]" role={multiple ? 'group' : 'radiogroup'}>
      {choices.map((choice, index) => {
        const checked = picked.includes(index)
        return (
          <button
            key={index}
            type="button"
            role={multiple ? 'checkbox' : 'radio'}
            aria-checked={checked}
            onClick={() => onToggle(index)}
            className={`flex min-h-[60px] cursor-pointer items-center gap-[12px] rounded-[8px] border px-[24px] py-[12px] text-left ${
              checked ? 'border-brand-base bg-brand-soft' : 'border-line-strong bg-surface-page'
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex h-[24px] w-[24px] shrink-0 items-center justify-center border ${
                multiple ? 'rounded-[4px]' : 'rounded-full'
              } ${checked ? 'bg-brand-base border-brand-base' : 'bg-surface-page border-line-input'}`}
            >
              {checked && multiple ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 8L6 12L14 4"
                    stroke="currentColor"
                    className="text-text-on-brand"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
              {checked && !multiple ? (
                <span className="bg-surface-page h-[12px] w-[12px] rounded-full" />
              ) : null}
            </span>

            <span
              className={`text-[16px] leading-[140%] ${checked ? 'text-text-strong font-bold' : 'text-text-body'}`}
            >
              {choice}
            </span>
          </button>
        )
      })}
    </div>
  )
}
