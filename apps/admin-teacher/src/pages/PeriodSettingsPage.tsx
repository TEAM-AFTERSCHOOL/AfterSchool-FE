import { Modal, Toast } from '@afterschool/ui'
import { PeriodCalendar } from '../features/period/ui/PeriodCalendar'
import { PeriodDateTimeField } from '../features/period/ui/PeriodDateTimeField'
import { PeriodModeSelector } from '../features/period/ui/PeriodModeSelector'
import { PeriodStatusBanner } from '../features/period/ui/banner/PeriodStatusBanner'
import { PeriodSettingsFooter } from '../features/period/ui/PeriodSettingsFooter'
import { usePeriodSettings } from '../features/period/model/usePeriodSettings'
import { formatPeriodRange } from '../features/period/lib/formatPeriod'
import type { PeriodTab } from '../features/period/model/period.types'

type PeriodTabItem = {
  value: PeriodTab
  text: string
}

const PERIOD_TABS: readonly PeriodTabItem[] = [
  { value: 'enrollment', text: '수강 신청 기간' },
  { value: 'survey', text: '설문 기간' },
]

export const PeriodSettingsPage = () => {
  const { tab, title, banner, calendar, form, modal, notification, actions } = usePeriodSettings()

  let periodMessage: string

  if (form.isUnchangedExpired) {
    periodMessage = '종료된 기간이에요. 새 종료 일시를 설정해 주세요.'
  } else if (form.feedback) {
    periodMessage = form.feedback
  } else if (form.hasValidationError) {
    periodMessage = '종료 일시는 시작 일시보다 늦게 설정해 주세요.'
  } else if (form.isOpen) {
    periodMessage = '진행 중에는 종료 일시만 수정할 수 있어요.'
  } else if (form.valid) {
    periodMessage = `${formatPeriodRange(form.draft, form.mode)}로 설정돼요.`
  } else {
    periodMessage = '시작·종료 일시와 시간을 모두 선택해 주세요.'
  }

  return (
    <div className="text-text-body mx-auto w-[80%] max-w-[1500px] pt-[64px] pb-[96px]">
      <div
        role="tablist"
        aria-label="기간 설정 종류"
        className="border-line-default mb-[48px] flex border-b"
      >
        {PERIOD_TABS.map((item) => (
          <button
            key={item.value}
            id={`period-tab-${item.value}`}
            type="button"
            role="tab"
            aria-selected={tab === item.value}
            aria-controls="period-panel"
            onClick={() => actions.selectTab(item.value)}
            className={`cursor-pointer border-b px-[16px] pb-[12px] text-[20px] leading-[140%] ${tab === item.value ? 'border-text-sub font-bold' : 'text-text-sub border-transparent'}`}
          >
            {item.text}
          </button>
        ))}
      </div>

      <div id="period-panel" role="tabpanel" aria-labelledby={`period-tab-${tab}`}>
        <PeriodStatusBanner {...banner} />

        <div className="mb-[24px] flex items-center justify-between gap-[16px]">
          <h2 className="text-[24px] leading-[140%] font-bold">{title} 기간 설정</h2>
          <PeriodModeSelector
            mode={form.mode}
            onChange={actions.selectMode}
            disabled={form.isOpen}
          />
        </div>

        <div className="grid items-stretch gap-[48px] xl:grid-cols-[minmax(0,0.79fr)_minmax(0,1fr)]">
          <PeriodCalendar {...calendar} />
          <div className="flex min-w-0 flex-col gap-[24px]">
            <PeriodDateTimeField
              label="시작 일시"
              disabled={form.isOpen}
              value={form.draft.start}
              onSelectDate={actions.selectStartDate}
              onChange={actions.updateStart}
            />
            <PeriodDateTimeField
              label="종료 일시"
              value={form.draft.end}
              onSelectDate={actions.selectEndDate}
              onChange={actions.updateEnd}
            />
            <div
              aria-live="polite"
              className={`mt-auto flex min-h-[72px] items-center justify-center gap-[8px] rounded-[12px] border px-[24px] py-[16px] text-center text-[16px] leading-[165%] font-bold ${form.hasValidationError ? 'border-line-error text-status-error bg-status-error-soft' : form.valid ? 'border-status-info text-status-info bg-status-info-soft' : 'border-line-input text-text-sub bg-surface-subtle'}`}
            >
              <span
                aria-hidden="true"
                className="flex size-[18px] shrink-0 items-center justify-center rounded-full border text-[12px] font-normal"
              >
                i
              </span>
              {periodMessage}
            </div>
          </div>
        </div>

        <PeriodSettingsFooter
          tab={tab}
          canSave={form.valid}
          resetDisabled={form.isOpen}
          onReset={actions.reset}
          onSave={actions.requestSave}
        />
      </div>
      <Modal {...modal} size="wide" />
      {notification ? (
        <div className="pointer-events-none fixed top-[48px] left-1/2 z-50 w-max max-w-[calc(100%-32px)] -translate-x-1/2">
          <Toast
            key={notification.id}
            type="warning"
            message={notification.message}
            onDismiss={actions.dismissNotification}
          />
        </div>
      ) : null}
    </div>
  )
}
