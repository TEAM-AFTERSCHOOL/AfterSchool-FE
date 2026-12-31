import { dateTimeOf } from './validatePeriod'
import type { PeriodDraft } from '../model/period.types'

export const getOpenStateAfterSave = (
  draft: PeriodDraft,
  savedPeriod: PeriodDraft | undefined,
  opened: boolean | undefined,
  now = Date.now(),
): boolean | undefined => {
  if (dateTimeOf(draft.start) > now) return undefined
  if (savedPeriod && dateTimeOf(savedPeriod.end) <= now) return false
  return opened
}
