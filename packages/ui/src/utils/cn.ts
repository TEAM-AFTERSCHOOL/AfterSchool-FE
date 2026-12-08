type ClassValue = string | false | null | undefined

/** 조건부 className 을 하나의 문자열로 합칩니다. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
