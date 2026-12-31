import { useEffect, useState } from 'react'
import { dateTimeOf } from '../lib/validatePeriod'
import type { PeriodDraft, PeriodTab } from './period.types'

interface UsePeriodStatusOptions {
  tab: PeriodTab
  saved: Partial<Record<PeriodTab, PeriodDraft>>
  opened: Partial<Record<PeriodTab, boolean>>
}

export const usePeriodStatus = ({ tab, saved, opened }: UsePeriodStatusOptions) => {
  const [now, setNow] = useState(Date.now)

  useEffect(() => {
    const nextBoundary = Object.values(saved)
      .flatMap((period) => [dateTimeOf(period.start), dateTimeOf(period.end)])
      .filter((time) => time > now)
      .sort((a, b) => a - b)[0]
    if (nextBoundary === undefined) return

    const delay = Math.min(Math.max(nextBoundary - Date.now(), 0), 2_147_483_647)
    const timer = window.setTimeout(() => setNow(Date.now()), delay)
    return () => window.clearTimeout(timer)
  }, [saved, now])

  const savedPeriod = saved[tab]
  const isExpired = Boolean(savedPeriod && dateTimeOf(savedPeriod.end) <= now)
  const isWithinSavedPeriod = Boolean(
    savedPeriod && dateTimeOf(savedPeriod.start) <= now && !isExpired,
  )
  const isOpen =
    !isExpired && opened[tab] !== false && (opened[tab] === true || isWithinSavedPeriod)
  const periodLabel = tab === 'enrollment' ? '신청' : '설문'
  let periodStatus: string

  if (!savedPeriod) {
    periodStatus = '미설정'
  } else if (isExpired) {
    periodStatus = '종료'
  } else if (isOpen) {
    periodStatus = `${periodLabel} 중`
  } else if (opened[tab] === false) {
    periodStatus = `${periodLabel} 마감`
  } else {
    periodStatus = '오픈 예정'
  }

  const refreshNow = (timestamp = Date.now()) => setNow(timestamp)

  return { isExpired, isOpen, periodStatus, refreshNow }
}
