import { Block, Layout } from '@afterschool/ui'

function App() {
  return (
    <Layout header={{ role: 'STUDENT', name: '이태연', studentNumber: 2114 }}>
      <div className="bg-gray-300 w-[588px] p-[20px]">
        <div>페이지 내용</div>
        <Block
          label="월요일 강좌"
          text="파이썬으로 만드는 게임"
          subText="강세아 선생님"
          badge={{ text: '신청 완료', backgroundColor: 'bg-brand-base' }}
        />

        <Block
          label="수요일 강좌"
          info="아래 강좌 목록에서 수강할 강좌를 신청해주세요."
          badge={{
            text: '미신청',
            backgroundColor: 'bg-surface-page',
            fontColor: 'text-brand-base',
            borderColor: 'border-brand-base',
          }}
        />
      </div>
    </Layout>
  )
}

export default App
