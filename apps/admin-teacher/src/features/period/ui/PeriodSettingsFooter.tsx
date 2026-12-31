import { CourseFormButton } from '../../../shared/ui/index'
import type { PeriodTab } from '../model/period.types.ts'

interface PeriodSettingsFooterProps {
  tab: PeriodTab
  canSave: boolean
  onReset: () => void
  onSave: () => void
  disabled?: boolean
  resetDisabled?: boolean
}

export const PeriodSettingsFooter = ({
  tab,
  canSave,
  onReset,
  onSave,
  disabled = false,
  resetDisabled = false,
}: PeriodSettingsFooterProps) => (
  <footer className="border-line-default mt-[48px] flex flex-wrap items-center justify-between gap-[24px] border-t pt-[24px]">
    <p className="text-text-sub flex items-center gap-[8px] text-[14px] leading-[160%]">
      <span
        aria-hidden="true"
        className="flex size-[18px] shrink-0 items-center justify-center rounded-full border text-[12px]"
      >
        i
      </span>
      {tab === 'enrollment'
        ? '수강신청이 열리면 등록된 기선발 명단이 정원에 바로 반영돼요.'
        : '설문 기간에는 수강한 강좌의 만족도 설문에 참여할 수 있어요.'}
    </p>
    <div className="ml-auto flex gap-[12px]">
      <CourseFormButton
        label="초기화"
        size="m"
        variant="tertiary"
        disabled={disabled || resetDisabled}
        onClick={onReset}
      />
      <CourseFormButton
        label="기간 저장"
        size="m"
        disabled={disabled || !canSave}
        onClick={onSave}
      />
    </div>
  </footer>
)
