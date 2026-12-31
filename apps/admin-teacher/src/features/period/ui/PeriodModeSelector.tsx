import { SelectChip } from '../../../shared/ui/index'
import type { PeriodMode } from '../model/period.types.ts'

interface PeriodModeSelectorProps {
  mode: PeriodMode
  onChange: (mode: PeriodMode) => void
  disabled?: boolean
}

export const PeriodModeSelector = ({
  mode,
  onChange,
  disabled = false,
}: PeriodModeSelectorProps) => (
  <div className="flex gap-[8px]" aria-label="기간 설정 방식">
    <SelectChip
      disabled={disabled}
      className="disabled:cursor-not-allowed disabled:opacity-50"
      selected={mode === 'day'}
      onClick={() => onChange('day')}
    >
      하루만
    </SelectChip>
    <SelectChip
      disabled={disabled}
      className="disabled:cursor-not-allowed disabled:opacity-50"
      selected={mode === 'range'}
      onClick={() => onChange('range')}
    >
      기간 설정
    </SelectChip>
  </div>
)
