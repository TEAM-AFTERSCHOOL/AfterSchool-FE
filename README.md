# AFTERSCHOOL-FE

pnpm workspace + Turborepo 기반 React + TypeScript 모노레포.

## 구조

```
AFTERSCHOOL-FE/
├─ pnpm-workspace.yaml       # 워크스페이스 범위 + 의존성 버전 카탈로그
├─ turbo.json                # 태스크 파이프라인 + 캐시 설정
├─ public/                   # 두 앱이 공유하는 정적 파일 (favicon 등)
├─ tsconfig.base.json        # 모든 패키지가 extends 하는 공통 TS 설정
├─ apps/
│  ├─ user/                  # 사용자 앱        (dev: 5180)
│  └─ admin-teacher/         # 관리자/교사 앱   (dev: 5181)
└─ packages/
   ├─ ui/                    # @afterschool/ui             공용 컴포넌트·스타일 유틸
   ├─ api/                   # @afterschool/api            API 클라이언트·타입
   └─ eslint-config/         # @afterschool/eslint-config  공용 ESLint 설정
```

## 요구 환경

- Node.js >= 22.12 (`.nvmrc`: 24)
- pnpm 12.26.0 — `corepack enable` 후 `package.json`의 `packageManager`가 버전을 고정합니다.

## 시작하기

```bash
pnpm install
pnpm dev          # 두 앱 동시 실행 (5180, 5181)
pnpm dev:user     # 사용자 앱만
pnpm dev:admin    # 관리자 앱만
```

## 스크립트 (루트)

모든 태스크는 Turborepo를 통해 실행됩니다.

| 명령어           | 설명                                         |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | apps/* 전체 dev 서버 병렬 실행               |
| `pnpm build`     | 의존 패키지 타입체크 후 apps/* 프로덕션 빌드 |
| `pnpm typecheck` | 전체 패키지 타입체크                         |
| `pnpm lint`      | 전체 패키지 ESLint                           |
| `pnpm format`    | Prettier 일괄 정렬                           |
| `pnpm clean`     | 빌드 산출물 + turbo 캐시 제거                |

특정 패키지만 실행할 때는 필터를 사용합니다.

```bash
pnpm build --filter @afterschool/user      # 해당 앱과 그 의존 패키지만
pnpm lint --filter '...[origin/develop]'   # 변경된 패키지만
```

## Turborepo

`turbo.json`의 태스크 그래프:

- `build` → 의존 패키지의 `build`·`typecheck`를 먼저 실행 (`^build`, `^typecheck`), 산출물 `dist/**` 캐싱
- `typecheck`, `lint` → 의존 패키지 먼저 실행, 로그 캐싱
- `dev`, `preview` → `persistent: true`, 캐시하지 않음

캐시는 `.turbo/`에 저장되고 두 번째 실행부터 건너뜁니다 (`>>> FULL TURBO`). `packages/ui`를 수정하면 그 패키지를 쓰는 앱의 캐시만 무효화되고, 무관한 패키지는 캐시를 그대로 사용합니다.

```bash
pnpm build --force      # 캐시 무시하고 강제 실행
pnpm build --dry=json   # 실행 없이 태스크 그래프만 확인
```

`globalDependencies`(`tsconfig.base.json`, `pnpm-workspace.yaml`)와 lockfile이 캐시 키에 포함되므로, 공통 설정을 바꾸면 전체가 다시 빌드됩니다.

## 규칙

- **의존성 버전은 `pnpm-workspace.yaml`의 `catalog`에서만 관리합니다.** 각 `package.json`은 `"react": "catalog:"` 처럼 참조하므로, 버전을 올릴 때는 카탈로그 한 곳만 수정하면 모든 앱에 동일하게 적용됩니다.
- 워크스페이스 내부 패키지는 `"@afterschool/ui": "workspace:*"` 로 참조합니다.
- `packages/*`는 빌드 산출물 없이 TS 소스를 그대로 export 합니다 (Vite가 트랜스파일).
- 두 앱이 같은 코드를 쓰게 되면 `packages/`로 옮깁니다.
- 정적 파일(favicon 등)은 레포 루트 `public/`에 둡니다. 각 앱의 `vite.config.ts`가 `publicDir`을 이 경로로 지정하므로 `/favicon.svg` 처럼 루트 기준으로 참조하면 됩니다. 앱별로 다른 정적 파일이 필요해지면 해당 앱의 `publicDir`만 자기 디렉터리로 되돌리세요.
