import { z } from 'zod'
import { isAnswered, type SurveyQuestion } from './question'

const answerSchema = z.union([z.string(), z.array(z.number())])

export const createSurveyFormSchema = (questions: SurveyQuestion[]) =>
  z
    .object({ answers: z.record(z.string(), answerSchema.optional()) })
    .superRefine(({ answers }, context) => {
      for (const question of questions) {
        if (question.required && !isAnswered(answers[question.id])) {
          context.addIssue({
            code: 'custom',
            path: ['answers', String(question.id)],
            message: '필수 문항에 응답해 주세요.',
          })
        }
      }
    })
