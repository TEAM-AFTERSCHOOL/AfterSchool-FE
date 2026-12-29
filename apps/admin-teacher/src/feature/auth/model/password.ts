export const PASSWORD_GUIDE = '영문, 숫자, 특수문자를 포함한 8~20자로 입력해주세요.'

const PASSWORD_PATTERN = /^(?=\S{8,20}$)(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z\d\s]).*$/

export const isPasswordValid = (password: string) => PASSWORD_PATTERN.test(password)
