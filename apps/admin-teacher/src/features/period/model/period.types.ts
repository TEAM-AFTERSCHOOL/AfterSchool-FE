export type PeriodTab = 'enrollment' | 'survey'
export type PeriodMode = 'day' | 'range'

export interface PeriodDateTime {
  date: string
  hour: string
  minute: string
}

export interface PeriodDraft {
  start: PeriodDateTime
  end: PeriodDateTime
}
