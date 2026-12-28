import { Info, Layout } from '@afterschool/ui'
import { CourseList } from '../feature/courseList/ui/CourseList'
import { MyAfterSchool } from '../feature/myAfterSchool/ui/MyAfterSchool'
import { MOCK_MY_COURSES } from '../feature/myCourses/model/mockMyCourses'
import { PeriodBanner } from '../feature/myCourses/ui/PeriodBanner'
import { MyCourses } from '../feature/myCourses/ui/MyCourses'
import { MOCK_SURVEYS } from '../feature/survey/model/mockSurveys'
import useSurveyNoticeStore from '../feature/survey/model/surveyNotice'
import { PendingSurveys } from '../feature/survey/ui/PendingSurveys'
import { useNavigate } from 'react-router'
import { SEMESTER, STUDENT } from '../shared/model/mockStudent'
import { ROUTES, surveyPath } from '../shared/router/routes'
import usePeriodStore from '../shared/store/period'
import { NoticeModal } from '../shared/ui/NoticeModal'
import type { PeriodStatus } from '../shared/types/PeriodStatus'

// 날짜는 아직 목값입니다. API 가 붙으면 신청 시작·종료 시각으로 만들어야 합니다.
const PERIOD_INFO: Record<PeriodStatus, string> = {
  WAITING: '현재는 신청 오픈 전 기간이에요. 11.30(월) 9:00 오픈 예정이에요.',
  OPEN: '현재는 방과후 신청 기간이에요. 12.04(수) 9:00 종료 예정이에요.',
  CLOSED: '방과후 신청이 마감됐어요. 12.04(수) 9:00 에 종료됐어요.',
  SURVEY: '',
}

export const MainPage = () => {
  const navigate = useNavigate()
  const period = usePeriodStore((state) => state.status)
  // 설문 기간에 처음 들어왔을 때만 2초 띄웁니다. 한 번 보고 나면 이번 방문에는 다시 뜨지 않습니다.
  const noticeSeen = useSurveyNoticeStore((state) => state.seen)
  const markNoticeSeen = useSurveyNoticeStore((state) => state.markSeen)

  // 수업이 끝나면 설문부터 받고, 내 수강 내역을 같이 보여줍니다.
  if (period === 'SURVEY') {
    const left = MOCK_SURVEYS.filter((survey) => !survey.done).length
    // 다 내고 나면 부탁 대신 고맙다는 말로 바뀝니다.
    const banner =
      left === 0
        ? {
            prefix: '모든 강좌의',
            highlight: '만족도 설문을 완료했어요!',
            description: '소중한 의견을 남겨주셔서 감사해요.',
          }
        : {
            prefix: '수강한 강좌의',
            highlight: '만족도 설문에 참여해주세요.',
            description: '소중한 의견이 다음 개설에 반영되어요.',
          }
    return (
      <Layout header={{ ...STUDENT, onLogoClick: () => navigate(ROUTES.main) }}>
        <div className="mx-auto flex w-[80%] flex-col gap-[48px] pb-[64px]">
          {/* 아직 낼 설문이 남았을 때만 알려줍니다. */}
          <NoticeModal
            open={!noticeSeen && left > 0}
            title="현재는 설문 조사 기간이에요"
            description="자신이 수강한 강좌의 설문 조사를 완료해주세요."
            autoCloseMs={2000}
            onClose={markNoticeSeen}
          />
          <PeriodBanner
            semester={SEMESTER}
            {...banner}
            summary={`설문 참여 ${MOCK_SURVEYS.length - left} / ${MOCK_SURVEYS.length}`}
          />
          <PendingSurveys
            courses={MOCK_MY_COURSES}
            surveys={MOCK_SURVEYS}
            onSelect={(course) => navigate(surveyPath(course.id))}
          />
          <MyCourses
            courses={MOCK_MY_COURSES}
            surveys={MOCK_SURVEYS}
            onSurvey={(course) => navigate(surveyPath(course.id))}
          />
        </div>
      </Layout>
    )
  }

  // 신청이 끝나면 목록 대신 확정된 수강 내역만 보여줍니다.
  if (period === 'CLOSED') {
    return (
      <Layout header={{ ...STUDENT, onLogoClick: () => navigate(ROUTES.main) }}>
        <div className="mx-auto flex w-[80%] flex-col gap-[48px] pb-[64px]">
          <PeriodBanner
            semester={SEMESTER}
            prefix="현재"
            highlight="방과후 수업이 진행 중이에요."
            description="신청 및 변경 기간이 종료되었어요."
            summary={`강좌 ${MOCK_MY_COURSES.length}개 수강 중`}
          />
          <MyCourses courses={MOCK_MY_COURSES} />
        </div>
      </Layout>
    )
  }

  return (
    <Layout header={{ ...STUDENT, onLogoClick: () => navigate(ROUTES.main) }}>
      <div className="mx-auto w-[80%]">
        <div className="flex flex-col gap-[48px]">
          <MyAfterSchool />
          <CourseList />
        </div>
        <div>
          <Info text={PERIOD_INFO[period]} />
        </div>
      </div>
    </Layout>
  )
}
