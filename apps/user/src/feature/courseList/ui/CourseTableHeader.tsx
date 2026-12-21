export const CourseTableHeader = () => {
  return (
    <div className="text-text-strong flex flex-col items-start gap-[10px] self-stretch rounded-t-[16px] bg-gray-200 px-[48px] py-[12px] text-[16px] leading-[165%] font-normal">
      <div className="flex w-full items-center gap-[1.7094%]">
        <div className="w-[32.7635%]">강좌명</div>
        <div className="flex w-[32.0513%]">
          <div className="w-[33.3333%] text-center">요일</div>
          <div className="w-[33.3333%] text-center">학년</div>
          <div className="w-[33.3333%] text-center">수강료</div>
        </div>
        <div className="w-[22.7920%] pr-[1.7094%] text-center">인원</div>
        <div className="w-[7.2650%] text-center">신청</div>
      </div>
    </div>
  )
}
