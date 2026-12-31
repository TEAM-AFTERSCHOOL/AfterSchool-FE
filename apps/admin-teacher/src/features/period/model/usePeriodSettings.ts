import { useState } from 'react'
import { toPeriodDateTime } from '../lib/date'
import {
  dateTimeOf,
  emptyDraft,
  hasPastDateTimeChanges,
  validateSaveTime,
} from '../lib/validatePeriod'
import { formatPeriodRange } from '../lib/formatPeriod'
import { getOpenStateAfterSave } from '../lib/getOpenStateAfterSave'
import type { PeriodDateTime, PeriodDraft, PeriodMode, PeriodTab } from './period.types'
import { usePeriodStatus } from './usePeriodStatus'
import { useToastNotification } from '../../../shared/hooks/useToastNotification'

export const usePeriodSettings = () => {
  const [tab, setTab] = useState<PeriodTab>('enrollment')
  const [modes, setModes] = useState<Record<PeriodTab, PeriodMode>>({
    enrollment: 'range',
    survey: 'range',
  })
  const [month, setMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  )
  const [drafts, setDrafts] = useState<Record<PeriodTab, PeriodDraft>>(() => ({
    enrollment: emptyDraft(),
    survey: emptyDraft(),
  }))
  const [saved, setSaved] = useState<Partial<Record<PeriodTab, PeriodDraft>>>({})
  const [opened, setOpened] = useState<Partial<Record<PeriodTab, boolean>>>({})
  const [activeDate, setActiveDate] = useState<'start' | 'end'>('start')
  const [feedback, setFeedback] = useState('')
  const [showEndEditConfirm, setShowEndEditConfirm] = useState(false)
  const { notification, notify, dismissNotification } = useToastNotification()
  const { isExpired, isOpen, periodStatus, refreshNow } = usePeriodStatus({ tab, saved, opened })
  const savedPeriod = saved[tab]
  const draft = isOpen && savedPeriod ? { ...drafts[tab], start: savedPeriod.start } : drafts[tab]
  let mode = modes[tab]
  if (
    isOpen &&
    mode === 'day' &&
    draft.start.date &&
    draft.end.date &&
    draft.end.date !== draft.start.date
  ) {
    mode = 'range'
  }
  const setMode = (nextMode: PeriodMode) => {
    setModes((before) => ({ ...before, [tab]: nextMode }))
  }
  const title = tab === 'enrollment' ? '수강 신청' : '설문'
  const startTime = dateTimeOf(draft.start)
  const endTime = dateTimeOf(draft.end)
  const complete = Number.isFinite(startTime) && Number.isFinite(endTime)
  const valid = complete && endTime > startTime
  const isUnchangedExpired = isExpired && JSON.stringify(draft) === JSON.stringify(savedPeriod)
  const isSameMinuteClosedPeriod = isUnchangedExpired && startTime === endTime
  const hasValidationError = complete && !valid && !isSameMinuteClosedPeriod

  const ensureEditable = () => {
    if (!isOpen) return true
    notify('시작 일시나 설정 방식을 수정하려면 먼저 닫아 주세요.')
    return false
  }

  const canUpdatePeriod = (next: PeriodDraft) => {
    if (!isOpen) return true
    if (!savedPeriod || JSON.stringify(next.start) !== JSON.stringify(savedPeriod.start)) {
      notify('진행 중에는 종료 일시만 수정할 수 있어요.')
      return false
    }
    return true
  }

  const validateDraftBeforeSave = () => {
    const error = validateSaveTime(draft, Date.now(), savedPeriod)
    if (error === 'invalid') return false
    if (error === 'past') {
      notify('이미 지난 시각은 저장할 수 없어요. 현재 시각 이후로 설정해 주세요.')
      return false
    }
    return true
  }

  const savePeriod = () => {
    if (!canUpdatePeriod(draft) || !validateDraftBeforeSave()) return
    const now = Date.now()
    refreshNow(now)
    setSaved((before) => ({ ...before, [tab]: draft }))
    setOpened((before) => ({
      ...before,
      [tab]: getOpenStateAfterSave(draft, savedPeriod, before[tab], now),
    }))
    setFeedback(`${formatPeriodRange(draft, mode)}로 설정됐어요.`)
  }

  const updateDraft = (next: PeriodDraft, validatePastTime = true) => {
    if (!canUpdatePeriod(next)) return false
    const changesToPastTime = hasPastDateTimeChanges(draft, next)
    if (validatePastTime && changesToPastTime) {
      notify('이미 지난 날짜나 시각으로 수정할 수 없어요.')
      return false
    }
    setDrafts((before) => ({ ...before, [tab]: next }))
    if (isOpen && mode === 'day' && next.end.date && next.start.date !== next.end.date) {
      setMode('range')
    }
    setFeedback('')
    return true
  }

  const selectDate = (date: string) => {
    if (isOpen) {
      updateDraft({
        ...draft,
        end: { ...draft.end, date: draft.end.date === date ? '' : date },
      })
      return
    }
    const isStart = draft.start.date === date
    const isEnd = draft.end.date === date
    if (isStart || isEnd) {
      updateDraft({
        start: { ...draft.start, date: isStart ? '' : draft.start.date },
        end: { ...draft.end, date: isEnd ? '' : draft.end.date },
      })
      setActiveDate(isStart ? 'start' : 'end')
      return
    }
    if (mode === 'day') {
      updateDraft({ start: { ...draft.start, date }, end: { ...draft.end, date } })
      return
    }
    if (!draft.start.date && !draft.end.date) {
      const updated = updateDraft({ ...draft, end: { ...draft.end, date } })
      if (updated) setActiveDate('start')
      return
    }
    const startDate = activeDate === 'start' ? date : draft.start.date
    const endDate = activeDate === 'end' ? date : draft.end.date
    const reversed = startDate && endDate && startDate > endDate
    const updated = updateDraft({
      start: { ...draft.start, date: reversed ? endDate : startDate },
      end: { ...draft.end, date: reversed ? startDate : endDate },
    })
    if (updated) setActiveDate(activeDate === 'start' ? 'end' : 'start')
  }

  const openNow = () => {
    if (isOpen) return
    if (!draft.end.date) {
      notify('종료일을 먼저 선택해 주세요.')
      return
    }
    const hasEndHour = draft.end.hour !== ''
    const hasEndMinute = draft.end.minute !== ''
    if (hasEndHour !== hasEndMinute) {
      notify('종료 시와 분을 모두 선택해 주세요.')
      return
    }
    const now = new Date()
    const end = {
      ...draft.end,
      hour: draft.end.hour || '23',
      minute: draft.end.minute || '59',
    }
    if (dateTimeOf(end) <= now.getTime()) {
      refreshNow(now.getTime())
      notify('종료 일시는 현재 시각보다 늦게 설정해 주세요.')
      return
    }
    refreshNow(now.getTime())
    const next = {
      start: toPeriodDateTime(now),
      end,
    }
    const nextMode = mode === 'day' && next.start.date !== next.end.date ? 'range' : mode
    updateDraft(next, false)
    setActiveDate('start')
    setMode(nextMode)
    setSaved((before) => ({ ...before, [tab]: next }))
    setOpened((before) => ({ ...before, [tab]: true }))
    setMonth(new Date(now.getFullYear(), now.getMonth(), 1))
    setFeedback(`${formatPeriodRange(next, nextMode)}로 설정됐어요.`)
  }

  const selectTab = (nextTab: PeriodTab) => {
    setTab(nextTab)
    setActiveDate('start')
    setFeedback('')
  }

  const selectMode = (nextMode: PeriodMode) => {
    if (!ensureEditable()) return
    if (nextMode === 'day') {
      const date = draft.start.date || draft.end.date
      updateDraft(
        {
          start: { ...draft.start, date },
          end: { ...draft.end, date },
        },
        false,
      )
    }
    setMode(nextMode)
  }

  const toggleOpen = () => {
    if (isOpen) {
      if (!savedPeriod) return
      const now = new Date()
      const next = { start: savedPeriod.start, end: toPeriodDateTime(now) }
      setDrafts((before) => ({ ...before, [tab]: next }))
      setSaved((before) => ({ ...before, [tab]: next }))
      setOpened((before) => ({ ...before, [tab]: false }))
      refreshNow(now.getTime())
      setMode(mode)
      setMonth(new Date(now.getFullYear(), now.getMonth(), 1))
      setActiveDate('end')
      setFeedback(`${title} 기간이 종료됐어요.`)
    } else {
      openNow()
    }
  }

  const selectRange = (startDate: string, endDate: string) => {
    if (!ensureEditable()) return
    const updated = updateDraft({
      start: { ...draft.start, date: startDate },
      end: { ...draft.end, date: endDate },
    })
    if (updated) setActiveDate('start')
  }

  const reset = () => {
    if (!ensureEditable()) return
    updateDraft(emptyDraft())
    setMode('range')
    setActiveDate('start')
  }

  const requestSave = () => {
    if (!canUpdatePeriod(draft) || !validateDraftBeforeSave()) return
    if (isOpen && savedPeriod && JSON.stringify(savedPeriod.end) !== JSON.stringify(draft.end)) {
      setShowEndEditConfirm(true)
      return
    }
    savePeriod()
  }

  return {
    tab,
    title,
    banner: {
      tab,
      savedPeriod,
      isExpired,
      isOpen,
      periodStatus,
      onToggleOpen: toggleOpen,
    },
    calendar: {
      month,
      startDate: draft.start.date,
      endDate: draft.end.date,
      onMonthChange: setMonth,
      onSelect: selectDate,
      onSelectRange: !isOpen && mode === 'range' ? selectRange : undefined,
    },
    form: {
      isOpen,
      isUnchangedExpired,
      mode,
      draft,
      hasValidationError,
      valid,
      feedback,
    },
    modal: {
      open: showEndEditConfirm,
      title: '종료 일시를 수정하시겠어요?',
      description: `현재는 ${tab === 'enrollment' ? '신청' : '설문'} 기간이에요. 종료 일시를 바꾸면 즉시 반영돼요.`,
      cancelText: '취소',
      confirmText: '반영하기',
      tone: 'brand' as const,
      onClose: () => setShowEndEditConfirm(false),
      onConfirm: () => {
        setShowEndEditConfirm(false)
        savePeriod()
      },
    },
    notification,
    actions: {
      selectTab,
      selectMode,
      reset,
      requestSave,
      updateStart: (start: PeriodDateTime) => updateDraft({ ...draft, start }),
      updateEnd: (end: PeriodDateTime) => updateDraft({ ...draft, end }),
      selectStartDate: () => {
        if (ensureEditable()) setActiveDate('start')
      },
      selectEndDate: () => {
        setActiveDate('end')
      },
      dismissNotification,
    },
  }
}
