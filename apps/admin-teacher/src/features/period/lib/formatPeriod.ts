import type { PeriodDateTime, PeriodDraft, PeriodMode } from '../model/period.types'

const formatPeriodDateTime = (value: PeriodDateTime) => {
  const weekday = new Date(`${value.date}T00:00:00`).toLocaleDateString('ko-KR', {
    weekday: 'short',
  })
  return `${value.date.replaceAll('-', '.')}(${weekday}) ${value.hour}:${value.minute}`
}

export const formatPeriodRange = (draft: PeriodDraft, mode: PeriodMode) =>
  `${formatPeriodDateTime(draft.start)} ~ ${mode === 'day' ? `${draft.end.hour}:${draft.end.minute}` : formatPeriodDateTime(draft.end)}`
