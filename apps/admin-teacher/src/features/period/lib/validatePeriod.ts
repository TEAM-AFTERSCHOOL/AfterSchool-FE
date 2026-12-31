import { isPastDateTime } from './date'
import type { PeriodDateTime, PeriodDraft } from '../model/period.types'

export const emptyDateTime = (): PeriodDateTime => ({ date: '', hour: '', minute: '' })
export const emptyDraft = (): PeriodDraft => ({ start: emptyDateTime(), end: emptyDateTime() })

export const dateTimeOf = (value: PeriodDateTime) =>
  value.date && value.hour !== '' && value.minute !== ''
    ? new Date(`${value.date}T${value.hour}:${value.minute}`).getTime()
    : NaN

export const validateSaveTime = (
  draft: PeriodDraft,
  now = Date.now(),
  savedPeriod?: PeriodDraft,
) => {
  const start = dateTimeOf(draft.start)
  const end = dateTimeOf(draft.end)
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 'invalid'
  const keepsSavedStart = savedPeriod && dateTimeOf(savedPeriod.start) === start
  if ((start < now && !keepsSavedStart) || end <= now) return 'past'
  return null
}

export const hasPastDateTimeChanges = (before: PeriodDraft, next: PeriodDraft, now = new Date()) =>
  (['start', 'end'] as const).some(
    (field) =>
      JSON.stringify(next[field]) !== JSON.stringify(before[field]) &&
      isPastDateTime(next[field], now),
  )
