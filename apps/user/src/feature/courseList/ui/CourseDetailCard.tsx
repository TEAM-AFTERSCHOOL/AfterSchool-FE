import { useEffect } from 'react'
import { Badge, Button } from '@afterschool/ui'
import type { PeriodStatus } from '../../../shared/types/PeriodStatus'
import { applyButtonOf, DAY_LABEL, type ApplyButton } from '../model/applyButton'
import type { Course } from '../model/course'

interface CourseDetailCardProps {
  course: Course | null
  period: PeriodStatus
  /** 이미 신청·대기한 강좌가 차지한 요일입니다. */
  takenDays: Set<string>
  onApply: () => void
  onClose: () => void
}

/**
 * 상세에서는 취소를 빨간 버튼으로 보여줍니다.
 * 강좌 목록 행은 칸이 좁아 지금처럼 흰 버튼을 그대로 씁니다.
 */
const CANCEL_TONE = {
  backgroundColor: 'bg-status-error-soft',
  fontColor: 'text-status-error',
  borderColor: 'border-line-error',
  bold: true,
}
const CANCEL_BUTTON: Record<'APPLIED' | 'WAITLISTED', ApplyButton> = {
  APPLIED: { text: '신청 취소', ...CANCEL_TONE },
  WAITLISTED: { text: '대기 취소', ...CANCEL_TONE },
}

/** 뱃지는 내 신청 상태를 그대로 보여줍니다. */
const STATE_BADGE = {
  APPLIED: { text: '수강 중', backgroundColor: 'bg-brand-base', fontColor: 'text-text-on-brand' },
  WAITLISTED: {
    text: '대기 중',
    backgroundColor: 'bg-brand-base',
    fontColor: 'text-text-on-brand',
  },
  NONE: {
    text: '미신청',
    backgroundColor: 'bg-brand-soft',
    fontColor: 'text-text-strong',
    borderColor: 'border-brand-base',
  },
} as const

/** 라벨은 왼쪽, 값은 오른쪽에 붙는 회색 칸입니다. */
const DetailField = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-surface-muted flex h-[56px] flex-1 items-center justify-between gap-[12px] rounded-[8px] px-[24px]">
    <span className="text-text-sub shrink-0 text-[14px] leading-[160%]">{label}</span>
    <span className="text-text-strong truncate text-[20px] leading-[140%] font-bold tracking-[-0.2px]">
      {value}
    </span>
  </div>
)

export const CourseDetailCard = ({
  course,
  period,
  takenDays,
  onApply,
  onClose,
}: CourseDetailCardProps) => {
  // 카드가 떠 있는 동안 Esc 로 닫고, 뒤 페이지는 스크롤되지 않게 막습니다.
  useEffect(() => {
    if (!course) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [course, onClose])

  if (!course) return null

  // 마감 뒤에는 신청할 것도, 내 상태를 보여줄 것도 없어서 닫기만 크게 둡니다.
  // 설문 기간도 더 신청할 게 없어서 마감과 똑같이 보여줍니다.
  const closed = period === 'CLOSED' || period === 'SURVEY'
  // 오픈 전에는 아직 아무도 신청하지 않았으므로 목록과 똑같이 미신청으로 둡니다.
  const mine = period !== 'WAITING' && (course.state === 'APPLIED' || course.state === 'WAITLISTED')
  const badge = mine ? STATE_BADGE[course.state as 'APPLIED' | 'WAITLISTED'] : STATE_BADGE.NONE
  const button =
    period === 'OPEN' && mine
      ? CANCEL_BUTTON[course.state as 'APPLIED' | 'WAITLISTED']
      : applyButtonOf(period, course.day, course.state, takenDays)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-[24px] backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={course.name}
        // 카드 안을 눌렀을 때는 닫히지 않게 바깥으로 올라가는 클릭을 막습니다.
        onClick={(event) => event.stopPropagation()}
        className="bg-surface-page flex w-[738.5px] flex-col rounded-[16px] px-[48px] py-[32px]"
      >
        <div className="flex items-center justify-between">
          <span className="text-text-body text-[16px] leading-[165%]">
            {DAY_LABEL[course.day] ?? course.day} 강좌
          </span>
          {closed ? null : (
            <Badge
              text={badge.text}
              backgroundColor={badge.backgroundColor}
              fontColor={badge.fontColor}
              borderColor={'borderColor' in badge ? badge.borderColor : undefined}
            />
          )}
        </div>

        <h2 className="text-text-strong mt-[16px] text-[24px] leading-[140%] font-bold tracking-[-0.24px]">
          {course.name}
        </h2>
        <p className="text-text-sub text-[14px] leading-[160%]">{course.teacher}</p>

        <div className="mt-[32px] flex flex-col gap-[24px]">
          <div className="flex gap-[24px]">
            <DetailField label="강사명" value={course.teacher} />
            <DetailField
              label="현재인원 / 최대인원"
              value={`${course.enrolled} / ${course.capacity}명`}
            />
          </div>
          <div className="flex gap-[24px]">
            <DetailField label="요일" value={DAY_LABEL[course.day] ?? course.day} />
            <DetailField label="대상 학년" value={course.grade} />
          </div>
          <div className="flex gap-[24px]">
            {closed ? (
              <DetailField label="교실" value={course.classroom} />
            ) : (
              <DetailField
                label="수강료"
                value={course.fee === 0 ? '무료' : `${course.fee.toLocaleString('ko-KR')} 원`}
              />
            )}
            <DetailField label="교재" value={course.textbook} />
          </div>
        </div>

        {closed ? (
          // 마감 뒤에는 닫기 하나만 카드 폭 전체로 둡니다.
          <button
            type="button"
            onClick={onClose}
            className="bg-button-tertiary-bg text-text-strong mt-[32px] h-[56px] w-full cursor-pointer rounded-[12px] border border-gray-300 text-[18px] leading-[130%] font-bold"
          >
            닫기
          </button>
        ) : (
          <div className="mt-[32px] flex items-center gap-[24px]">
            {/* 버튼은 폭이 내용만큼만 잡혀서, 같은 모양의 칸으로 감싸 반씩 나눠 갖게 합니다. */}
            <div className="flex flex-1 flex-col">
              <button
                type="button"
                onClick={onClose}
                className="bg-button-tertiary-bg text-text-strong h-[48px] cursor-pointer rounded-[12px] border border-gray-300 text-[18px] leading-[130%] font-bold"
              >
                닫기
              </button>
            </div>
            <div className="flex flex-1 flex-col">
              <Button
                onClick={onApply}
                text={button.detailText ?? button.text}
                backgroundColor={button.backgroundColor}
                fontColor={button.fontColor}
                borderColor={button.borderColor}
                bold={button.bold}
                disabled={button.disabled}
                height={48}
                fontSize={18}
                radius={12}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
