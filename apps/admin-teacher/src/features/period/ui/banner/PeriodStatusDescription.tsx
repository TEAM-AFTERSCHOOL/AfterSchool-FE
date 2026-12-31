import type { PeriodTab } from '../../model/period.types.ts'

interface PeriodStatusDescriptionProps {
  tab: PeriodTab
  hasSavedPeriod: boolean
  periodStatus: string
}

const DESCRIPTION = {
  enrollment: {
    saved: '설정한 기간에만 학생이 수강신청하고 취소할 수 있어요.',
    empty: '신청 기간을 설정해주세요. 설정한 기간에만 학생이 수강신청하고 취소할 수 있어요.',
  },
  survey: {
    saved: '설정한 기간에만 학생이 만족도 설문에 참여할 수 있어요.',
    empty: '설문 기간을 설정해주세요. 설정한 기간에만 학생이 방과후 설문에 응답할 수 있어요.',
  },
}

export const PeriodStatusDescription = ({
  tab,
  hasSavedPeriod,
  periodStatus,
}: PeriodStatusDescriptionProps) => {
  const description = DESCRIPTION[tab]
  const message = hasSavedPeriod
    ? `현재는 ${periodStatus} 상태예요. ${description.saved}`
    : description.empty

  return (
    <p role="status" className="text-text-sub mt-[4px] text-[16px] leading-[165%]">
      {message}
    </p>
  )
}
