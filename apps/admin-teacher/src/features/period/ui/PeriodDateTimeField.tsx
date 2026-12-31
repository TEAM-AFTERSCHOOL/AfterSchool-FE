import type { PeriodDateTime } from '../model/period.types.ts'

interface PeriodDateTimeFieldProps {
  label: string
  value: PeriodDateTime
  onSelectDate: () => void
  onChange: (value: PeriodDateTime) => void
  disabled?: boolean
}

export const PeriodDateTimeField = ({
  label,
  value,
  onSelectDate,
  onChange,
  disabled = false,
}: PeriodDateTimeFieldProps) => (
  <section className="bg-surface-muted rounded-[16px] px-[32px] py-[24px]">
    <div className="mb-[16px] flex items-center justify-between gap-[16px]">
      <h3 className="text-[16px] font-bold">{label}</h3>
      <button
        type="button"
        onClick={onSelectDate}
        disabled={disabled}
        className="cursor-pointer text-[14px] leading-[160%] enabled:hover:underline disabled:cursor-not-allowed disabled:opacity-50"
      >
        {value.date ? value.date.replaceAll('-', '.') : '날짜를 선택해 주세요'}
      </button>
    </div>
    <div className="grid grid-cols-2 gap-[16px]">
      {(['hour', 'minute'] as const).map((unit) => (
        <div key={unit} className="relative">
          <select
            aria-label={`${label} ${unit === 'hour' ? '시' : '분'}`}
            value={value[unit]}
            disabled={disabled}
            onFocus={onSelectDate}
            onChange={(event) => onChange({ ...value, [unit]: event.target.value })}
            className="text-text-sub focus-visible:outline-line-focus block h-[48px] w-full cursor-pointer appearance-none rounded-[12px] bg-white pr-[40px] pl-[16px] text-[14px] focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>
              선택해주세요
            </option>
            {Array.from({ length: unit === 'hour' ? 24 : 60 }, (_, index) =>
              String(index).padStart(2, '0'),
            ).map((number) => (
              <option key={number} value={number}>
                {number}
                {unit === 'hour' ? '시' : '분'}
              </option>
            ))}
          </select>
          <img
            src="/Header/BottomArr.svg"
            alt=""
            draggable={false}
            className="pointer-events-none absolute top-1/2 right-[20px] h-[6px] w-[9px] -translate-y-1/2"
          />
        </div>
      ))}
    </div>
  </section>
)
