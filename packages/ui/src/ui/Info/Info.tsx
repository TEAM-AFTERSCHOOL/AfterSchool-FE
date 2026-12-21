import type { InfoProps } from './Info.types'

/** 내용이 없을 때 블록 가운데에 띄우는 안내 문구. */
export const Info = ({ text }: InfoProps) => {
  return (
    <p className="text-text-disabled py-[24px] text-center text-[14px] leading-[160%] font-normal">
      {text}
    </p>
  )
}
