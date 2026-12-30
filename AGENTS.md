# AGENTS.md

AI 코딩 에이전트용 지시 파일이다. 사람용 설명은 `README.md`에 있다.

## 프로젝트

- 자연어 요청으로 화면을 만드는 디자인 시스템 템플릿. 사용자는 디자이너(비개발자)다. 사용자에게는 쉬운 말로 짧게 설명한다.
- 원본 순서: `DESIGN.md`(디자인 값) → 코드(`src/`) → 피그마(코드에서 만든 사본). 피그마를 원본으로 취급하지 않는다.
- 스타일 변경(브랜드 컬러·라운드 등)은 `DESIGN.md`에 미리 정의한 **테마 프리셋**을 고르는 방식으로만 한다. 테마는 대표 컬러 1개와 라운드 기준값만 갖고, 서브 컬러·라운드 단계는 거기서 자동 계산한다(`docs/CONVENTIONS.md`). 테마를 바꿔도 기본 토큰·규칙은 바뀌지 않는다.
- 사이트는 두 영역으로 나뉜다. 라이브러리(`/docs`, 기본 테마의 토큰·컴포넌트 갤러리)는 시스템 관리자만 고친다. 프로토타입(`/prototypes/<YYMMDD-topic>`)은 화면마다 따로 만들고, 화면을 만들면 그 `screen/` 브랜치의 고정 Vercel 미리보기 주소 + 경로를 링크로 준다.
- 화면은 프로토타입을 먼저 만들고, 피그마 Generated 화면은 프로토타입을 확정한 뒤 필요할 때만 `/sync`로 만든다. 만들면 둘은 같은 이름의 한 쌍이다. 수정할 때마다 자동으로 맞추지 않는다. 사용자가 동기화 스킬을 실행할 때만 맞춘다(`.claude/rules/sync.md` 참고).
- 파일 위치·이름: `docs/CONVENTIONS.md` · 현재 상태: `PROGRESS.md`
- 팀 결정은 Notion Meeting 페이지의 Decisions에 있다. 아래 "확정된 기준"이 그 요약이다.

## 확정된 기준

팀이 확정한 기준이다. 해당 규칙 문서(`DESIGN.md` · `docs/UX.md` · `docs/WRITING.md` · `docs/PATTERNS.md` · `docs/BRIEF.md`)에 같은 내용이 있으면 그 문서가 기준이다.

- **MVP 범위**: 라이트 모드 + 컴포넌트 40개. 다크모드는 나중에(사이트 위 메뉴의 미리보기만 둔다).
  - Button · Input · Select · Checkbox · Switch · Card · Modal · Toast · Textarea · Radio · Badge · Avatar · Tabs · List item · Top bar · Bottom sheet · Spinner · Skeleton · Banner
  - 9차 미팅에서 더함: Calendar · DateInput · SegmentedControl · Stepper · BottomNavigation · Chip · Counter · Carousel · IconButton · TextButton · Divider · Accordion · Result · NumberKeypad · ProgressBar · Tooltip · NotificationBadge · Agreement
  - 11차 미팅에서 더함: BodyTitle · BulletInfo · TooltipBubble. 카드형 Select도 정식으로 넣었고, Select의 한 종류라 개수에는 세지 않는다.
- **없는 UI는 묻고 임시로 만든다**: 40개(및 `DESIGN.md`에 정의된 것)에 없는 컴포넌트·패턴이 필요하면 혼자 정하지 않고 "있는 컴포넌트로 대신 / 새로 만들기"를 사용자에게 묻는다. 새로 만들면 임시로 만든 것이라고 기록하고, 디자인이 확정되면 시스템 관리자에게 추가를 요청해 그 컴포넌트로 바꾼다. 절차는 `docs/BRIEF.md` "없는 컴포넌트가 필요할 때"를 따른다.
- **참고 라이브러리**: 한 라이브러리를 그대로 쓰지 않는다. 부품 뼈대(코드)는 shadcn/ui, 색·글자 규칙은 당근 SEED + 토스 TDS, 문구·화면 규칙은 토스 TDS(규칙만 참고하고 문장은 새로 씀. 토스 자료는 복사 금지), AI 활용 방식은 당근 SEED, 색 단계별 용도·모서리·그림자는 Vercel Geist를 참고한다. shadcn/ui에 없는 앱 부품(Top bar · Bottom sheet)은 당근·토스를 참고해 새로 만든다. 하단 고정 버튼은 새 부품이 아니라 Button을 화면 아래에 고정하는 배치이고, 구성은 `docs/PATTERNS.md`를 따른다.
- **작은 결정은 담당자가**: 이름 · 표기처럼 작은 결정은 그 내용을 적는 문서의 담당자가 정하고 팀에 알린다
- **만드는 화면**: 앱 화면(모바일). 기준 화면 폭은 `DESIGN.md`(1-2)에서 정한다.
- **기본 스타일**: 글꼴 Pretendard, 기본 테마는 주황 대표 컬러 + SEED 라운드 값, 아이콘은 Lucide(채움은 `DESIGN.md` 아이콘 채움 규칙대로 그린 `src/components/icons/fill/` 모음)
- **디자인 토큰 이름**: 기본 색표 + 쓰임새 이름의 2단(`docs/CONVENTIONS.md`)
- **화면 문구 말투**: 기본 '~해요', 엄격한 화면(약관·동의·조건 고지문 전문 등, `docs/WRITING.md` "말투")은 '~합니다'
- **컴포넌트 이름·속성**: shadcn/ui · 당근 · 토스를 비교해 정하고, 코드와 피그마에서 같게 쓴다
- **피그마**: 코드를 기준으로 자동 생성하고, 세부만 피그마에서 다듬는다
- 태스크·결정은 사람이 Notion Task DB에서 관리한다. GitHub Issues로 태스크를 만들지 않는다.
- 저장소는 공개다. 파일·커밋 메시지·PR 본문에 팀원을 적을 때는 성을 빼고 이름만 쓴다(예: 한나, 수진). 이메일·전화번호 같은 개인정보와 토큰·키 같은 비밀 값은 올리지 않는다(비밀 값은 각자 PC의 `.env.local`에 두고 `.gitignore`로 막는다).

## 역할과 작업 범위

| 역할 | 하는 일 | 고칠 수 있는 곳 | 스킬 |
|---|---|---|---|
| 시스템 관리자 | 디자인 시스템(토큰·테마·컴포넌트·규칙·스킬)을 만들고 고친다 | 저장소 전체 · 피그마 전체 | 전부 |
| 화면 작업자 | 디자인 시스템으로 화면을 만든다 | 본인 화면만: 본인 브리프(`briefs/`) · 본인 프로토타입(`src/app/prototypes/`) · 피그마 Generated의 본인 프레임 | `/audit` 외 전부. `/sync` · `/pull`은 본인 화면 범위만 |

- Step이 있는 태스크(0-x ~ 6-x)는 시스템 관리자 작업이다. MVP 기간에는 팀원 전원이 시스템 관리자다.
- Step 없이 화면을 만들어 달라는 요청이나 작업자 스킬 호출은 화면 작업이다. 어느 쪽인지 애매하면 사용자에게 묻는다.
- 화면 주인은 브리프의 `owner` 값(GitHub 아이디)이다. 화면 작업자는 `owner`가 본인인 화면만 고친다. 다른 사람의 화면은 읽기만 하고, 고쳐야 하면 사용자에게 알린다.
- 화면 작업 중에는 `DESIGN.md` · `docs/` · `src/components/` · `src/styles/` · `.claude/` · 규칙 파일을 고치지 않는다
- 화면에 필요한 토큰·테마가 없으면 새로 만들지 않는다. 멈추고 "시스템 관리자에게 요청이 필요하다"고 알린다(Notion Task DB에 Backlog 카드로 요청).
- 화면에 필요한 컴포넌트가 없으면 "확정된 기준"의 없는 UI 규칙을 따른다. 새로 만드는 컴포넌트는 본인 프로토타입 폴더 안에만 만들고 `src/components/`에는 넣지 않는다.
- 화면 1개 = `screen/` 브랜치 1개. 여러 단계 흐름은 흐름 1개 = 브랜치 1개로, 단계별 프로토타입을 한 브랜치에 둔다. 화면 작업은 push까지만 하고 PR을 만들지 않는다(링크는 브랜치 미리보기 주소). 사용자가 팀 공유용으로 합치자고 할 때만 PR을 만들고, `.claude/rules/git.md`의 리뷰·머지 규칙을 따른다.

## 꼭 지킬 것

규칙의 원칙만 적는다. 상세 절차는 "규칙 지도"의 파일에 있다.

- main에 직접 commit·push하지 않고, 어떤 브랜치에서도 force push하지 않는다. 이 두 가지는 `.claude/settings.json`의 차단 설정이 막는다. 막히면 우회하지 말고 사용자에게 브랜치 → PR로 안내한다.
- 머지는 사용자가 대화에서 직접 요청할 때만 하고, 무엇을 어디에 합치는지 다시 확인받는다
- Notion은 현재 사용자의 카드만 고친다. 다른 사람 카드는 읽기만 한다.
- 코드·피그마·사이트 동기화는 사용자가 스킬을 실행할 때만 한다

## 규칙 지도

| 주제 | 파일 | 읽는 때 |
|---|---|---|
| 세션 시작 순서 | `.claude/rules/session-start.md` | 세션 시작 (Claude Code가 자동으로 읽음) |
| Git 작업 · 동시 작업 | `.claude/rules/git.md` | 브랜치·커밋·PR·머지 (자동) |
| Notion 연결 · Notion 작성 | `.claude/rules/notion.md` | Notion 카드·페이지 작업 (자동) |
| 동기화 | `.claude/rules/sync.md` | 코드·피그마 맞추기 (`src/`·`DESIGN.md`·`briefs/`를 다룰 때 자동) |
| `PROGRESS.md` · 문서 연결 | `.claude/rules/docs.md` | 문서를 고칠 때 (`*.md`·`.claude/`·`.github/`를 다룰 때 자동) |
| 차단 설정 | `.claude/settings.json` · `.claude/hooks/` | 항상 (규칙이 아니라 시스템이 막음) |
| 파일 위치 · 이름 · MD 작성 | `docs/CONVENTIONS.md` | 파일·브랜치·커밋 만들 때, MD를 쓰거나 고칠 때 |
| 디자인 값 · 디자인 Do/Don't | `DESIGN.md` | 화면·컴포넌트·토큰 작업 |
| UX · 문구 · 화면 패턴 Do/Don't | `docs/UX.md` · `docs/WRITING.md` · `docs/PATTERNS.md` | 화면 작업 · `/ui-review` |
| 화면 요청서(브리프) | `docs/BRIEF.md` | 화면 요청 · `/brief` |
| 현재 상태 | `PROGRESS.md` | 세션 시작 |

- MD를 쓰거나 고칠 때(말투 · 표시 · 출처 · Do's and Don'ts · 같은 규칙은 한 곳에만)는 `docs/CONVENTIONS.md` "MD 작성", 새 규칙을 넣을 곳은 `.claude/rules/docs.md` "규칙 추가"를 따른다
- 아직 없는 파일은 해당 태스크에서 만든다. 없는 파일의 규칙은 지어내지 않고 사용자에게 묻는다.

## 레인

| 레인 | 태스크 |
|---|---|
| Core | 1-0 · 1-1 · 2-1 ~ 2-4 |
| MD | 1-2 ~ 1-7 |
| Figma | 3-1 ~ 3-5 |
| Agent | 4-1 ~ 4-5 |
| 전원 | 0-x · 5-1 |

## 스킬

| 스킬 | 역할 | 하는 일 | 쓸 수 있는 시점 |
|---|---|---|---|
| `/sync` | 모두(범위는 역할별) | 코드 → 피그마 방향. 관리자: `DESIGN.md`·코드 변경을 코드 테마·피그마 Variables·메인 컴포넌트·아이콘·`/docs`에 반영. 작업자: 본인 프로토타입 → 같은 이름의 피그마 Generated 프레임. | 토큰 2-2·3-1, 컴포넌트 3-4, 화면 4-5 머지 후 |
| `/pull` | 모두(범위는 역할별) | 피그마 → 코드 방향. 관리자: 피그마 메인 컴포넌트 수정 → `DESIGN.md`·코드. 작업자: 피그마 Generated의 본인 프레임 → 같은 이름의 프로토타입. | 컴포넌트 3-4, 화면 4-5 머지 후 |
| `/audit` | 관리자 | 불일치 리포트(수정하지 않음): `DESIGN.md`↔코드↔피그마, 규칙 MD↔`README.md`, `PROGRESS.md`·PR↔Task DB 상태. Notion 연결이 없으면 Notion 점검은 건너뛰고 알림. | 3-5 머지 후 |
| `/brief` | 작업자 | 자연어 요청 → 브리프(`owner` 기록). 빠진 필수 항목은 화면마다 최대 3개 질문(세는 법은 `docs/BRIEF.md` "몇 개 묻나"). 보통 `/generate-screen`이 자동 호출. | 4-1 머지 후 |
| `/ui-review` | 작업자 | 생성물을 `docs/UX.md`·`docs/WRITING.md` 기준으로 점검 | 4-2 머지 후 |
| `/generate-screen` | 작업자 | 브리프 → 구성 계획 → 사용자 확인 → 기본 테마로 프로토타입 생성(피그마는 확정 후 필요하면 `/sync`). 끝나면 그 화면의 프로토타입 링크를 알림. | 4-3 머지 후 |
| `/theme` | 작업자 | 생성한 화면에 테마 프리셋을 적용·비교. 본인 프로토타입에만 적용하고 피그마는 `/sync`로 맞춤. `DESIGN.md`는 바꾸지 않음. | 4-4 머지 후 |

- `.claude/skills/`에 없는 스킬은 실행하지 않고 사용자에게 알린다. 스킬은 로컬 Claude Code에서만 실행한다.
- 작업자 스킬을 쓰는 중에는 "역할과 작업 범위"의 화면 작업 제한을 지킨다
- 화면 요청은 `/generate-screen`(시작 시 `/brief`를 자동으로 거침) → `/theme`(선택) → `/ui-review` 순서로 처리한다. 사용자가 "화면 만들어줘"라고만 해도 `/generate-screen`으로 시작한다. 다듬기는 피그마나 말(코드)로 하고, 끝나면 `/pull`(피그마에서 고침) 또는 `/sync`(말·코드로 고침)로 맞춘다. 브리프 필수 항목: 목적·시나리오, 플랫폼, 범위, 핵심 콘텐츠, 주요 액션, 출력 형태.

## 툴

- 저장소 작업은 각자 PC의 Claude Code에서만 한다. 클라우드 세션은 쓰지 않는다(피그마 연결·로컬 파일·프리뷰 불가).
- Chat 결과는 초안이다. 저장소 반영은 Claude Code가 브랜치 → PR로 한다.
- 카드의 `Hours`·`Tool`·`AI 설정`은 추천값이다. 기본으로 참고하되 작업에 맞게 바꿔도 된다. 강제하거나 사유 기록을 요구하지 않는다.
