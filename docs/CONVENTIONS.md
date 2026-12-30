# CONVENTIONS.md

파일 위치 · 이름 · MD 작성 규칙이다. 사람용 요약은 `README.md`에 있다.

> 상태: 초안

## 파일 위치

```plain text
repo/
├─ README.md              # 사람용 첫 안내
├─ AGENTS.md              # AI 작업 지시 (CLAUDE.md가 불러옴)
├─ CLAUDE.md              # Claude Code 진입점
├─ .gitignore             # 올리지 않을 파일(.env 비밀 값, node_modules 등)
├─ PROGRESS.md            # 현재 상태 (CLAUDE.md가 불러옴)
├─ DESIGN.md              # 기본 토큰 + 테마 프리셋(YAML) + 시각 규칙
├─ package.json           # 사이트 설치 목록과 실행 명령(`npm run dev` 등). package-lock.json은 npm이 자동 생성
├─ next.config.ts · tsconfig.json · postcss.config.mjs · eslint.config.mjs  # 사이트 설정 (시스템 관리자)
├─ docs/
│  ├─ CONVENTIONS.md
│  ├─ UX.md
│  ├─ WRITING.md
│  ├─ PATTERNS.md
│  ├─ BRIEF.md
│  ├─ EVAL.md
│  └─ components/        # 컴포넌트별 사용법 (자동 생성)
├─ briefs/                # 화면 요청 브리프. `owner` 값이 화면 주인 (화면 작업자)
├─ evals/                 # 평가 결과
├─ scripts/               # 스킬이 실행하는 프로그램(예: build-tokens.mjs, /sync가 tokens.css를 만들 때)
│  ├─ set-review-mode.sh  # 리뷰 모드(승인 1명 · 2명) GitHub 설정 바꾸기. 저장소 관리자가 실행
│  ├─ build-figma-variables.mjs  # /sync 2단계: tokens.css → 피그마 Variables 코드
│  ├─ build-figma-icons.mjs  # /sync 3단계: 채움 아이콘 모음 → 피그마 Icons 페이지 코드
│  ├─ rules.mjs  # 규칙 뽑기(`npm run rules`): 규칙 문서 4개에서 지금 만드는 화면에 필요한 규칙만 보여 준다
│  ├─ check-values.mjs  # 값 검사(`npm run check:values`): 직접 쓴 값 · 없는 토큰 · 새로 만든 부품. PR과 `screen/` 브랜치에서 자동으로 돈다
│  ├─ build-lucide-meta.mjs  # Lucide 원본 저장소의 카테고리 · 태그 → 사이트 Icons 페이지용 `src/app/docs/icons/lucide-meta.json`. lucide-react 판을 올릴 때 다시 실행
│  └─ figma-text-styles/  # 글자 스타일 피그마 플러그인. 피그마 앱에서 사람이 실행
├─ src/
│  ├─ components/icons/caret-down.tsx  # 화면에서 쓰는 채운 삼각형(좌우 이동 화살표가 있는 고르기 표시)
│  ├─ components/icons/triangle-alert-fill.tsx  # 화면에서 쓰는 채움 경고 삼각형(위험을 알리는 시트)
│  ├─ components/icons/fill/  # 직접 그린 Lucide 채움 아이콘 모음(`DESIGN.md` 아이콘 채움 규칙). README 표가 목록이고, 사이트 Icons 페이지와 /sync 3단계가 이 표를 읽는다
│  ├─ components/ui/     # 컴포넌트 코드(컴포넌트 하나 = 파일 하나, cn.ts · field.tsx · press.ts · active-indicator.ts · css-var.ts · portal-container.tsx는 공통 도우미)
│  ├─ styles/tokens.css  # DESIGN.md에서 자동 생성
│  ├─ styles/temp-theme.css  # 메인 컬러 · 다크모드 임시 미리보기(사이트 위 메뉴에서 고름). 정식으로 정하면 DESIGN.md로 옮기고 지운다
│  └─ app/
│     ├─ layout.tsx · globals.css · page.tsx  # 사이트 공통 틀 · 공통 스타일(웹에서만 쓰는 계산 값 · corner smoothing 보정 · 라운드 미리보기 · 움직임 포함, 토큰 아님) · 첫 화면 (시스템 관리자)
│     ├─ site-shell.tsx · site-nav.ts · branch-line.tsx · doc-page.tsx · toc-nav.tsx  # 사이트 틀(위 메뉴 · 왼쪽 메뉴 · 연관 화면 꺾은선 · 문서 · 목차) (시스템 관리자)
│     ├─ docs/           # 라이브러리: 기본 테마 토큰·아이콘·컴포넌트 갤러리 (시스템 관리자)
│     └─ prototypes/     # 화면별 프로토타입. 폴더 하나 = 화면 하나 = 링크 하나 (화면 작업자)
│        ├─ page.tsx · screens.ts · screen-preview.tsx · layout.tsx  # 프로토타입 목록 · 화면과 평가 기록 읽기 · 목록의 화면 미리보기 · 휴대폰 설정 (시스템 관리자)
│        ├─ records/  # Test links: 평가 기록(`evals/`)에서 화면 테스트 링크와 기록을 모아 자동으로 보여 준다 (시스템 관리자)
│        ├─ app-view.tsx  # 전체보기: 휴대폰에서 앱 화면만 꽉 차게 보기. ScreenFrame이 쓴다 (시스템 관리자)
│        ├─ screen-frame.tsx  # 앱 화면 틀(`ScreenFrame`): 상태 장면 · 버전 · 기기 화면(상태 바 · Chrome) · 기기 크기 고르기. 화면 작업자는 고치지 않는다 (시스템 관리자)
│        ├─ bottom-fixed.tsx  # 하단 고정 영역(`BottomFixed` · `BottomFixedSpacer`). 화면 작업자는 고치지 않는다 (시스템 관리자)
│        ├─ image-slot.tsx  # 이미지 자리(`ImageSlot`, 임시): 지도 · 동영상 · 사진 대신. 화면 작업자는 고치지 않는다 (시스템 관리자)
│        └─ scroll-header.tsx  # Top bar + Tabs 헤더 묶음(`ScrollHeader`): 내리면 Top bar만 숨음. 화면 작업자는 고치지 않는다 (시스템 관리자)
├─ .github/
│  ├─ pull_request_template.md
│  ├─ workflows/check.yml  # 자동 검사: 린트 · 타입 · 값 검사 · `DESIGN.md`와 `tokens.css`가 맞는지
│  └─ assets/            # README 등 문서에 쓰는 이미지
└─ .claude/
   ├─ settings.json      # 팀 공유 차단 설정(main 직접 commit·push, force push 막기)
   ├─ hooks/             # 차단 설정이 실행하는 스크립트
   ├─ rules/             # AGENTS.md에서 나눈 상세 규칙. Claude Code가 자동으로 읽음(일부는 `paths`로 해당 파일을 다룰 때만)
   └─ skills/            # sync, pull, audit, brief, generate-screen, ui-review
```

- "자동 생성" 파일은 직접 고치지 않는다. 원본을 고치고 `/sync`로 다시 만든다.

## 공통 이름 규칙

아래 표에 따로 정한 것이 없으면 이 규칙을 따른다

| 대상 | 규칙 | 예시 |
|---|---|---|
| 폴더·파일·브랜치 | 소문자 + 대시(kebab-case). 띄어쓰기·언더바(`_`)·대문자를 쓰지 않는다 | `src/components/ui/`, `bottom-sheet.tsx` |
| 예외: 규칙 문서 | 대문자 이름 + `.md` | `AGENTS.md`, `docs/UX.md` |
| 예외: 컴포넌트·아이콘 이름 | PascalCase (아래 "코드·피그마") | `BottomSheet` |
| `.claude/` 안의 규칙·훅·스킬 | kebab-case | `rules/session-start.md`, `hooks/guard-git.sh`, `skills/generate-screen/` |
| 예외: 스킬 파일 | Claude Code 형식대로 대문자 `SKILL.md` | `skills/generate-screen/SKILL.md` |
| GitHub 조직·저장소 | kebab-case. 주소: `https://github.com/ai-study-clickclick/design-system` | `ai-study-clickclick/design-system` |

## 디자인 토큰

| 대상 | 규칙 | 예시 |
|---|---|---|
| 1단 기본 색표(Primitive) | `palette.<색>-<단계>`. 실제 색 값 | `palette.orange-600`, `palette.gray-1000` |
| 2단 쓰임새 이름(Semantic) | `<쓰임새>.<이름>`. 1단 색을 가리킨다. 화면·컴포넌트에는 쓰임새 이름만 쓴다. | `bg.brand-solid`, `bg.neutral-weak`, `fg.neutral`, `stroke.neutral-weak` |
| 색 외 토큰 | `<종류>.<단계>`. 단계가 아닌 쓰임새 값은 `<종류>.<쓰임새>` | `space.4`, `radius.md`, `space.touch-min` |
| 글자 스타일 | `<역할>-<크기>` | `title-lg`, `body-md`, `label-sm` |
| 컴포넌트 토큰 | `<컴포넌트>-<종류>-<크기>-<상태>`. 없는 부분은 뺀다. 크기 값은 아래 "코드·피그마"의 컴포넌트 크기를 따르고, 크기가 둘 이상인 컴포넌트는 상태 토큰에도 크기를 붙인다(값이 같아도). | `button-primary-xl-pressed`, `tabs-md`, `tabs-md-unselected` |
| 토큰 참조 | 중괄호로 다른 토큰을 가리킨다(W3C DTCG 방식) | `{palette.orange-600}` |
| 피그마 Variables | 토큰 이름의 `.`을 `/`로 바꾼다 | `bg/brand-solid` |
| 피그마 Variables 묶음 | `primitive`(기본 색표) · `theme`(테마가 바꾸는 값) · `semantic`(쓰임새 색) · `space` · `typography` 5개. `primitive`는 고르는 목록에서 숨긴다. | `semantic`의 `bg/brand-solid` |
| 피그마 글자 값 | `typography/<글자 스타일>/<속성>`. 속성은 `tokens.css`와 같은 kebab-case `font-size` · `font-weight` · `line-height`다. 글꼴은 `font-family/base`다. | `typography/title-lg/font-size` |
| 피그마 글자 스타일 | 위 글자 스타일 이름과 같다 | `title-lg` |
| 코드에서 쓰기 | CSS 변수는 `.`을 `-`로 바꾼다. Tailwind 클래스는 쓰임새 이름 앞 그룹을 빼고 클래스 앞말로 쓴다(`bg.*` → `bg-*`, `fg.*` → `text-*`, `stroke.*` → `border-*`, `space.*` → `p-*`·`gap-*` 등, `radius.*` → `rounded-*`, 글자 스타일 → `text-*`). Tailwind 기본 색 · 간격 · 글자 크기는 쓸 수 없다(간격 0만 예외로 `p-0` · `top-0`을 쓴다). 토큰에 없는 숫자(`p-3` 등)는 오류 없이 스타일만 빠진다. 앱 화면(프로토타입) · 컴포넌트에는 대괄호 값(`p-[13px]` · `bg-[#ff0000]` 등)도 쓰지 않는다. 사이트 틀(라이브러리 사이트 · 프로토타입 화면 틀 `screen-frame.tsx`)은 PC 가이드가 없어 예외로 둔다. 값만 예외이고, 부품은 사이트에서도 `src/components/ui/`의 것을 쓴다. | `var(--bg-brand-solid)` · `bg-brand-solid` · `text-neutral` · `p-16` · `text-title-lg` |
| 테마 프리셋 | `theme.<name>`. 대표 컬러 1개(`brand.primary`)와 라운드 기준값(`radius.base`)만 정한다. 기본 토큰은 바꾸지 않는다. | `theme.ocean` |
| 브랜드 색 단계 | `brand.primary`에서 `palette.brand-100` ~ `palette.brand-900` 단계를 자동 생성한다(OKLCH 명도 단계). 쓰임새 이름(`bg.brand-solid` 등)은 이 단계를 가리키므로 대표 컬러만 바꿔도 함께 바뀐다. 예외: 기본 테마(`theme.default`)는 다시 계산하지 않고 `palette.orange-100` ~ `palette.orange-900`을 그대로 가리킨다. | `{palette.brand-600}` |
| 라운드 단계 | `radius.base`에서 나머지 단계를 비율로 계산한다. 단계 이름 · 비율은 `DESIGN.md` `rounded`를 따른다. | `radius.md` |
| DESIGN.md 안의 토큰 참조 | DESIGN.md는 Stitch 형식이라 그룹 이름을 앞에 붙인다. 위의 `{palette.orange-600}`은 `{colors.palette.orange-600}`로 쓴다. | `{colors.palette.orange-600}` |

## 코드·피그마

| 대상 | 규칙 | 예시 |
|---|---|---|
| 컴포넌트 이름 | PascalCase. 이름·속성은 shadcn/ui · 당근 · 토스를 비교해 정한다 | `Button` |
| 아이콘 | Lucide 아이콘 이름 그대로 | `ChevronRight` |
| 컴포넌트 파일 | kebab-case | `button.tsx` |
| 피그마 컴포넌트 | 코드와 같은 이름. Variant 속성명·값도 코드 props와 같게 | `Button` → `variant=primary, size=md` |
| 컴포넌트 속성 | 속성 이름 · 값이 두 단어 이상이면 camelCase. 코드 props와 피그마 Variant에 같게 쓴다. | `errorMessage` · `autoSize` · `tone=staticWhite` |
| 컴포넌트 크기 | 줄임말 `xs` · `sm` · `md` · `lg` · `xl`. 코드 `size` 속성 · 피그마 Variant · 컴포넌트 토큰 이름에 같은 값을 쓴다. 크기가 두 가지 이상이면 기본 크기도 이름에 적고, 하나뿐이면 적지 않는다. 토큰 이름 순서는 위 "디자인 토큰"의 컴포넌트 토큰을 따른다. | `Button` `size=xl` · `button-primary-xl` · `tabs-sm` |
| 브리프·평가 파일 | `YYMMDD-topic.md` | `261014-login.md` |
| 여러 단계 흐름의 브리프 | `YYMMDD-topic-<단계 번호>-<단계 이름>.md`. 프로토타입 폴더도 같은 이름이다. 앞부분(`YYMMDD-topic`)이 같으면 같은 흐름이다. | `261112-return-1-select.md` |
| 프로토타입 화면 | 폴더 `src/app/prototypes/YYMMDD-topic/`, 주소 `/prototypes/YYMMDD-topic`. 브리프와 같은 이름이다. 화면은 `ScreenFrame`(`prototypes/screen-frame.tsx`)으로 감싼다. 고친 화면은 버전 파일(`v0-1.tsx` · `v0-2.tsx`)로 남기고 `page.tsx`가 `versions`로 묶는다. | `/prototypes/261014-login` |
| 프로토타입 링크 | `https://design-system-git-<브랜치>-1nah.vercel.app` + 화면 주소. 브랜치 이름의 `/`는 `-`로 바꾼다. 주소 앞부분이 63자를 넘으면 Vercel이 잘라 바꾸므로, 실제 주소는 커밋 옆 Vercel 표시나 PR의 Vercel 댓글에서 확인한다. | `screen/261014-login` → `https://design-system-git-screen-261014-login-1nah.vercel.app/prototypes/261014-login` |
| 피그마 Generated 화면 | 프로토타입과 같은 이름의 프레임 | `261014-login` |

## Git

| 대상 | 규칙 | 예시 |
|---|---|---|
| 브랜치 | `type/step-topic`. 앞의 `docs/`·`feat/`는 작업 종류 표시일 뿐 폴더가 아니다. 파일 위치는 위 "파일 위치"를 따른다(예: `docs/1-3-ux-md` 브랜치에서도 파일은 `docs/UX.md`). | `docs/1-2-design-md` |
| 하위 브랜치 | `type/step-topic-detail`. 태스크 브랜치로 PR한다 | `docs/1-2-design-md-color` |
| 태스크 외 브랜치 | `chore/topic` | `chore/remove-test-md` |
| 화면 작업 브랜치 | `screen/YYMMDD-topic`. 여러 단계 흐름은 단계 번호 없이 흐름 이름으로 한 브랜치 | `screen/261014-login` · `screen/261112-return` |
| 커밋 메시지 | [Conventional Commits](https://www.conventionalcommits.org/) `type(step): 요약`. 화면 작업은 scope에 `screen`, 태스크 외는 scope 생략 | `docs(1-2): 컬러 토큰 추가` · `feat(screen): 로그인 화면` |
| PR 제목 | 커밋 메시지와 같은 형식(Squash merge 시 main 커밋 메시지가 됨) | `docs(1-2): DESIGN.md 초안` |

`type` 값:

| type | 쓰는 경우 |
|---|---|
| `docs` | MD 문서 작성·수정 |
| `feat` | 컴포넌트·스킬·화면 등 새 기능 |
| `fix` | 잘못된 동작·값 수정 |
| `refactor` | 동작 변화 없는 구조 정리 |
| `chore` | 설정·파일 정리 등 그 외 |

## MD 작성

### 적용 범위

| 문서 | 따르는 규칙 |
|---|---|
| 모든 MD (아래 예외 제외) | 공통 |
| 규칙 문서(`DESIGN.md` · `docs/UX.md` · `docs/WRITING.md` · `docs/PATTERNS.md`) | 공통 + 규칙 문서 |
| `README.md` · `.github/pull_request_template.md` | 공통. 사람용이라 말투만 "~합니다" |
| 스킬(`.claude/skills/*/SKILL.md`) | 공통. 머리(frontmatter)는 Claude Code 스킬 형식을 따른다 |
| 자동 생성 문서(`docs/components/*.md`) | 공통. 스킬 템플릿에서 맞추고 파일은 직접 고치지 않는다 |
| `docs/BRIEF.md` · `docs/EVAL.md` | 공통 |
| 작업 결과물(`briefs/` · `evals/`) | `docs/BRIEF.md`(브리프) · `docs/EVAL.md`(평가 결과) 양식과 파일 이름 규칙만. 사용자 요청 문장은 고치지 않는다. 예외: 개인정보는 `[개인정보]`로 바꾼다(`docs/BRIEF.md` "요청 원문과 개인정보"). |

### 공통

말투

- 문서 본문은 "~한다"로 쓴다
- 사용자 화면에 들어갈 문구는 `docs/WRITING.md`의 화면 말투를 따른다. 문서 안에 예시로 쓸 때는 따옴표로 감싼다(예: 버튼 "저장하기").
- 화면 문구 예시 · 코드 · 인용은 말투 · 마침표 규칙에서 제외한다

마침표

- 한 문장이면 끝에 찍지 않는다(목록 · 표 칸 · 제목 · 문단)
- 문장이 둘 이상이면 마지막 문장까지 모두 찍는다
- 표 칸에서 값 · 이름 뒤에 붙인 설명은 한 문장으로 본다(예: "PascalCase. 이름·속성은 … 정한다"). 설명이 두 문장 이상이면 마지막 문장까지 찍는다.

표기

- 토큰 · 키 · 파일명은 영어, 설명은 한글로 쓴다
- 파일명 · 토큰 · 명령은 백틱으로 감싼다
- 키는 위 "디자인 토큰"의 점 표기와 같게 쓴다

번호 · 링크

- 써도 되는 것: 태스크 번호, 규칙 값(px · 초), 문서 버전, 같은 문서 안 장 번호
- 쓰지 않는 것: Notion 링크, PR 번호, 날짜, 줄 수, 다른 문서의 장 번호
- 다른 문서는 파일 경로 + 장 제목으로 가리킨다(예: `docs/UX.md` "로딩")
- 외부 링크는 규칙을 따르는 데 필요한 표준 문서만 쓴다(예: Conventional Commits)
- 예외: 파일 이름 규칙의 날짜(`YYMMDD`)

쓰는 것과 쓰지 않는 것

| 구분 | MD | 예 |
|---|---|---|
| 규칙 · 값 | 쓴다 | 누르는 영역 44px |
| 판단 근거: AI가 규칙에 없는 상황을 판단할 때 필요한 이유 | 규칙 옆에 한 줄로 쓴다 | 손가락으로 정확히 누를 수 있는 크기 |
| 따를 기준: 값을 정할 때 참고할 라이브러리 | 이름만 쓴다(버전 · 주소 없이) | 배지 글자는 SEED Badge를 따른다 |
| 출처: 값을 가져온 곳 | 쓰지 않는다. PR 본문 "근거" 표에 쓴다. | SEED CSS 3.0.3의 값 |
| 히스토리: 문서 작성 방식 · 형식을 고른 이유 · 비교표 · 결정 과정 · 바뀐 내용 | 쓰지 않는다. 필요하면 Notion · PR에 쓴다. | Stitch 형식을 고른 이유 |
| 담당자 이름 | 쓰지 않는다(`PROGRESS.md` 제외) | — |

- 헷갈리면 "AI가 화면을 만들 때 이 문장이 필요한가"로 판단한다. 필요하면 근거 · 기준, 검수하는 사람만 필요하면 출처다.

표시

| 표시 | 뜻 | 쓰는 곳 | AI 행동 |
|---|---|---|---|
| 표시 없음 | 지킨다 | 모든 문서 | 지킬 수 없으면 만들기 전에 사람에게 묻는다 |
| `[권장]` | 기본으로 따른다 | 규칙 문서 | 브리프에 다른 요청이 있으면 그것을 따른다 |
| `[결정 필요]` | 팀 확정 전 | 모든 문서 | 함께 적힌 임시 값을 따른다. 임시 값이 없으면 지어내지 않고 사람에게 묻는다. |
| (웹 프로토타입에서 확인 불가) | 점검 범위 밖 | 규칙 문서 | `/ui-review`가 점검을 건너뛴다. 규칙은 지킨다. |

- 규칙 · 표 · 설명 문장 모두 표시가 없으면 지킨다. 강도가 낮은 규칙에만 `[권장]`을 붙인다.
- 기준 문서에서 값을 찾지 못하면 임의로 넣지 않고 `[결정 필요]`로 표시한다
- `[결정 필요]`는 정해지면 지운다. 값의 출처는 MD에 표시하지 않고 PR 본문 "근거" 표에 남긴다(출처가 없으면 "없음").
- 표시의 정의는 이 장에만 둔다. 다른 문서는 이 장을 가리킨다.

읽는 때 표시

규칙 문서 4개에서 지금 만드는 화면에 필요한 규칙만 뽑아 읽기 위한 표시다. 뽑는 프로그램은 `scripts/rules.mjs`다(`npm run -s rules -- <명령>`). 사람이 보는 화면에는 나오지 않는다.

```markdown
### 2-3. 여러 단계 흐름
<!-- 읽는 때: 상황=여러 단계; 단계=계획 -->

- 금액 요약은 결과를 맨 아래에 둔다 <!-- 읽는 때: 상황=돈 -->
```

| 키 | 뜻 | 쓸 수 있는 값 |
| --- | --- | --- |
| `화면` | 그 화면 성격일 때 읽는다 | `docs/PATTERNS.md` "화면 성격" 표의 이름 |
| `부품` | 그 컴포넌트를 쓸 때 읽는다 | `DESIGN.md` MVP 컴포넌트 표의 이름 |
| `상황` | 그 상황이 있을 때 읽는다 | `scripts/rules.mjs`의 `SITUATIONS` |
| `단계` | 언제 읽을지. 없으면 만들기 전에 읽는다 | `고르기`(화면 성격 고르기) · `계획`(구성 계획 전) |
| `시스템` | 화면을 만들 때 읽지 않는다. 컴포넌트가 이미 지키거나 시스템 관리자만 쓴다 | 값 없음 |
| `자동` | `npm run check:values`가 대신 확인한다 | 값 없음 |

- 제목 바로 아래 줄에 쓰면 그 장 전체와 하위 장에, 목록 · 표 줄 끝에 쓰면 그 줄과 딸린 줄에 적용한다
- 값은 `,`로, 키는 `;`로 나눈다. `화면` · `부품` · `상황`은 하나라도 맞으면 읽는다.
- 표시가 없으면 어느 화면에서나 읽는다. 헷갈리면 표시하지 않는다. 안 읽어서 빠지는 것이 더 나쁘다.
- 표시를 쓰거나 고치면 `npm run rules -- lint`로 이름이 맞는지 확인한다

### 규칙 문서

- 머리: 제목 아래에 `> 상태: 초안 v0.x · 태스크: 1-x`, 이어서 다루는 범위와 다른 문서와의 경계를 한 줄씩 쓴다
- 버전: 내용이 바뀌는 PR마다 0.1 올린다. 팀이 확정하면 v1.0으로 한다.
- `DESIGN.md`: 맨 위 YAML(Stitch 형식)은 그대로 두고 머리는 YAML 바로 아래에 둔다. 장 제목은 Stitch 장 이름을 따른다. YAML 주석에는 값 설명만 쓴다.
- 맨 끝은 `## Do's and Don'ts`다. 뒤에 다른 장을 두지 않는다.
- Do's 항목은 한 줄에 하나씩, 맞는지 확인할 수 있는 문장으로 쓴다(`/ui-review`가 이 목록으로 점검). 항목 아래에 하위 줄(출처 등)을 두지 않는다. 형식:

  ```markdown
  ## Do's and Don'ts

  `/ui-review`가 이 목록을 점검표로 쓴다. "(웹 프로토타입에서 확인 불가)" 표시가 있는 항목은 건너뛴다.

  ### <주제>

  - [ ] <해야 할 것: "~한다". 숫자 · 이름을 넣어 확인할 수 있게>
  - [ ] <하지 말 것: "~하지 않는다">
  - [ ] <프로토타입에서 확인할 수 없는 항목> (웹 프로토타입에서 확인 불가)
  ```

- 같은 규칙은 한 문서에만 쓴다. 다른 문서에서는 그 문서를 가리킨다.
