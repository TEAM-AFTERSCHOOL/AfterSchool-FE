export const CourseTableHeader = () => {
  return (
    <div className="flex flex-col items-start gap-[10px] self-stretch rounded-t-[16px] bg-gray-200 px-[48px] py-[12px] text-[16px] leading-[165%] font-normal text-text-strong">
      <div className="flex w-full gap-[1.7094%] items-center">
        <div className="w-[32.7635%]">강좌명</div>
        <div className="flex w-[32.0513%]">
          <div className="w-[33.3333%]">요일</div>
          <div className="w-[33.3333%]">학년</div>
          <div className="w-[33.3333%]">수강료</div>
        </div>
        <div className="w-[22.7920%] pl-[7.5%]">인원</div>
        <div className="w-[7.2650%]">신청</div>
      </div>
    </div>
  )
}
