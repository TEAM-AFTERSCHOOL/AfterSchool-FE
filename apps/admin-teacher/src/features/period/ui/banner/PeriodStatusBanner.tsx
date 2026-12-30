import { Badge, Button } from '@afterschool/ui'
import type { PeriodDraft, PeriodTab } from '../../model/period.types.ts'
import { PeriodStatusDescription } from './PeriodStatusDescription'
import { PeriodDateTimeTitle } from './PeriodDateTimeTitle'

interface PeriodStatusBannerProps {
  tab: PeriodTab
  savedPeriod?: PeriodDraft
  isExpired: boolean
  isOpen: boolean
  periodStatus: string
  onToggleOpen: () => void
}

export const PeriodStatusBanner = ({
  tab,
  savedPeriod,
  isExpired,
  isOpen,
  periodStatus,
  onToggleOpen,
}: PeriodStatusBannerProps) => (
  <section className="bg-surface-muted border-line-default mb-[48px] flex flex-wrap items-center justify-between gap-[24px] rounded-[16px] border px-[64px] py-[32px]">
    <div>
      <Badge
        text={periodStatus}
        backgroundColor={isExpired ? 'bg-white' : isOpen ? 'bg-brand-soft' : 'bg-transparent'}
        fontColor={isExpired || isOpen ? 'text-text-body' : 'text-text-sub'}
        borderColor={isOpen && !isExpired ? 'border-brand-base' : 'border-line-strong'}
      />
      <PeriodDateTimeTitle savedPeriod={savedPeriod} />
      <PeriodStatusDescription
        tab={tab}
        hasSavedPeriod={Boolean(savedPeriod)}
        periodStatus={periodStatus}
      />
    </div>
    <Button
      text={`지금 ${tab === 'enrollment' ? '신청' : '설문'} ${isOpen ? '닫기' : '열기'}`}
      onClick={onToggleOpen}
      backgroundColor={isOpen ? 'bg-status-error-soft' : 'bg-brand-base'}
      fontColor={isOpen ? 'text-status-error' : 'text-text-on-brand'}
      borderColor={isOpen ? 'border-status-error' : undefined}
      bold
      height={48}
      fontSize={16}
      radius={12}
    />
  </section>
)
