import { Info, Layout } from '@afterschool/ui'
import { CourseList } from './feature/courseList/ui/CourseList'
import { MyAfterSchool } from './feature/myAfterSchool/ui/MyAfterSchool'
import usePeriodStore from './shared/store/period'
import type { PeriodStatus } from './shared/types/PeriodStatus'

// 날짜는 아직 목값입니다. API 가 붙으면 신청 시작·종료 시각으로 만들어야 합니다.
const PERIOD_INFO: Record<PeriodStatus, string> = {
  WAITING: '현재는 신청 오픈 전 기간이에요. 11.30(월) 9:00 오픈 예정이에요.',
  OPEN: '현재는 방과후 신청 기간이에요. 12.04(수) 9:00 종료 예정이에요.',
  CLOSED: '방과후 신청이 마감됐어요. 12.04(수) 9:00 에 종료됐어요.',
}

function App() {
  const period = usePeriodStore((state) => state.status)

  return (
    <Layout header={{ role: 'STUDENT', name: '이태연', studentNumber: 2114 }}>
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

export default App
