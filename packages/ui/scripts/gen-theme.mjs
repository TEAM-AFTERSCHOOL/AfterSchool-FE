// colors.ts 를 읽어 Tailwind 용 @theme 토큰(src/styles/theme.css)을 만듭니다.
// 색을 바꿀 때는 colors.ts 만 고치고 `pnpm gen:theme` 을 돌리세요.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const src = join(here, '../src/styles/colors.ts')
const out = join(here, '../src/styles/theme.css')

// 순수 데이터 파일이므로 TS 구문만 걷어내고 그대로 평가합니다.
const raw = readFileSync(src, 'utf8')
  .replace(/export const colors =/, 'return')
  .replace(/as const/, '')
  .replace(/export default colors\s*$/, '')
const colors = new Function(raw)()

const lines = []
for (const [group, shades] of Object.entries(colors)) {
  lines.push(`\n  /* ${group} */`)
  for (const [name, value] of Object.entries(shades)) {
    lines.push(`  --color-${group}-${name}: ${value};`)
  }
}

writeFileSync(
  out,
  `/* 이 파일은 colors.ts 에서 자동 생성됩니다. 직접 고치지 마세요.
   색 변경: colors.ts 수정 → pnpm --filter @afterschool/ui gen:theme */

@theme {${lines.join('\n')}
}
`,
)
console.log(
  `생성: src/styles/theme.css (토큰 ${lines.filter((l) => l.startsWith('  --')).length}개)`,
)
