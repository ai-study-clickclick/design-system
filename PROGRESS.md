# PROGRESS.md

현재 상태다. AI는 세션 시작 때 이 파일과 `git log`를 함께 읽는다. 갱신 규칙은 `.claude/rules/docs.md` "PROGRESS.md"를 따른다.
지금 누가 무엇을 하는지는 Notion Task DB와 열린 PR이 기준이다

## 지금 단계

**2 Code 마무리 · 3 Figma · 4 Agent 시작** — 2-3 컴포넌트 머지, 9차 미팅 결정을 규칙 문서에 반영, 피그마 컴포넌트 · `/generate-screen` 시작

## 리뷰 모드

**`busy`(승인 1명)** — 9차 미팅에서 일부 인원이 제안 업무로 바쁜 기간에 쓰기로 함. 끝나면 `normal`(승인 2명)로 되돌린다(`.claude/rules/git.md` "리뷰 모드")

## 진행 중 · 다음 할 일

| Step | 할 일 | 상태 |
|---|---|---|
| 1-2 | `DESIGN.md`에 9차 결정 · 2-3 임시 값 반영, 남은 `[결정 필요]`(글자가 아닌 요소의 대비 기준값 · neutral solid 배경). 9차에서 임시로 한나 담당 | 다음 할 일 (한나) |
| 4-3 | `/generate-screen` | 다음 할 일 (한나) |
| 1-6 · 4-1 | `BRIEF.md` v0.6 | 진행 중 (지수) |
| 4-2 | `/ui-review` | 다음 할 일 (유진) |
| 3-2 | 코드 기준 피그마 컴포넌트 | 다음 할 일 (지수) |
| 1-6-1 | 브리프 재테스트(클로드로 대량 실행) | 다음 할 일 (지수 · 한나) |

## 주의 사항

- 9차 미팅 결정: 임시 컴포넌트 19개도 MVP에 넣음(38개) · Select는 글자만 있는 작은 선택에 한해 작은 드롭다운 허용 · 정보만 알리는 버튼 하나짜리 Modal은 "확인" 허용 · 16px 미만 연한 글자 굵기 기준 700 → 500 이상 · `body-sm` 사용처에 입력칸 도움말 · Switch `sm` 라벨 추가 · `DESIGN.md`와 `PATTERNS.md` Stepper 문장은 임시로 한나가 고침. 규칙 문서 반영은 1-2(`DESIGN.md` · `AGENTS.md` · `PATTERNS.md`, 한나) · 1-4(`WRITING.md`, 예은)에서 한다.
- 저장소는 organization(`ai-study-clickclick/design-system`)으로 이전해 공개. main 보호: PR 필수 · 승인은 "리뷰 모드" 인원 · Squash merge만.
- 2차 미팅에서 MVP 범위 · 참고 라이브러리 · 레인 담당 · GitHub 운영을 정함. 요약은 `AGENTS.md` "확정된 기준", 원문은 Notion Meeting "2차 미팅".
- 3차 미팅에서 A안(새 태스크 대신 작성한 MD 형식 통일 · 교차 검토 1주)을 정함. 다음 태스크(2-1 · 1-4 · 1-5 · 1-7 · 3-3 준비 · 4-x 준비) 담당은 다음 미팅에서 정함.
- 1-2에서 `DESIGN.md` 팀 결정 6개를 확정함: 기준 화면 폭 375px · 최대 480px, 로딩 표시 지연 0.2초(이후 SEED Loading 패턴에 맞춰 1초로 변경) · 최소 유지 0.4초, 주된 CTA는 주황, Banner는 SEED Page Banner 값, Select는 입력 버튼 + Bottom sheet, SEED에 없는 크기. 값은 `DESIGN.md`가 기준.
- 기본 테마 라운드는 SEED 값을 기준으로 한다("큰 라운드"를 SEED 값으로 해석). 화면 작업에서 작게 느껴지면 `radius.base`를 다시 정한다(`DESIGN.md` "Shapes").
- 2-4의 토큰 화면과 사이트 틀(위 메뉴 · 왼쪽 메뉴 · 목차)은 2-2로 옮겼다. 2-4에는 컴포넌트 갤러리만 남는다(2-3 후 `feat/2-4-docs`에서 `git merge origin/main`으로 이어 가고, 겹치는 파일은 main 쪽을 남긴다).
- 컴포넌트 크기 표기는 줄임말(`sm` · `md` · `lg`)로 정했다(`docs/CONVENTIONS.md` "코드·피그마"). `DESIGN.md` 본문 · YAML 토큰 이름도 v0.6에서 맞췄다(`button-medium` → `button-primary-md` 등). 옛 이름을 쓰는 코드는 새 이름으로 바꾼다.
- 6차 미팅에서 이름 · 표기처럼 작은 결정은 그 내용을 적는 문서의 담당자가 정하기로 함(`AGENTS.md` "확정된 기준")
- 규칙 담당 결정: 하단 고정 버튼은 새 컴포넌트가 아니라 Button 배치 패턴이다(MVP 19개 그대로). 여백 · 안전 영역 · 버튼 뒤 배경 값은 `DESIGN.md` "Layout"의 하단 고정 영역을 따른다.
- 2-3에서 `DESIGN.md` · 3-2 비교표에 없는 값과 속성은 임시로 넣었다(`src/styles/temp-tokens.css`, 코드 주석에 "임시"): Button `sm` · `xs`(32) · `md` 라운드 10, Textarea 높이(`DESIGN.md` 본문에만 있음), Select `plain`, Toast `icon`, Modal `showCloseButton`, corner smoothing(8차 미팅에서 보정 버전 · `radius.full` 제외로 정함, `DESIGN.md` 반영 전), 상태 색(비활성 상자 gray-300 · 혼자 있는 아이콘 · 탭 `fg.disabled-subtle` gray-500, 미선택 gray-500), Toast 라운드 12, 회색 연한 버튼 gray-300, 입력칸 라벨 600 · placeholder 500, Tabs 미선택 굵기 · sm 선택 줄 3, ListItem 제목 500 · `size` · `selected`, Badge weak 배경 · outline neutral 테두리 한 단계 진하게, Avatar `sm` 40 · ListItem 앞 요소 간격 10, Toast 본문 500 · Button `staticWhiteWeak`, 입력칸 아이콘 20, SegmentedControl 여백 md 4 · sm 2 · sm 라운드 8, BottomSheet 최소 높이 240 · 좌우 여백 20, 큰 제목 화면 위 간격 40, Divider 세로 줄 · 점, Chip outline brand-600, TopBar 아이콘 24 · 뒤로가기 · 닫기 26, 카드 안 이미지 라운드 `radius.sm`, Calendar · DateInput · SegmentedControl · Divider · Accordion · Stepper · IconButton · TextButton · Chip · BottomNavigation(Tabs `solid`는 Chip으로 합침) · Counter(수량 조절) · Carousel(이미지 슬라이드) · Result · InfoRow · NumberKeypad · ProgressBar · Tooltip · NotificationBadge · Agreement(토스 TDS · 당근 SEED 목록 비교로 추가) · Select `plain` 드롭다운, 라운드 단계를 `radius.base` × 비율로 계산 · 곡선 보정을 지원하는 브라우저에서만 1.45배. `DESIGN.md`(예은) · 3-2 비교표(수진)에 반영되면 임시 표시를 지운다. MVP 19개 밖 19개(Calendar · DateInput · SegmentedControl · Divider · Accordion · Stepper · IconButton · TextButton · Chip · BottomNavigation · Counter · Carousel · Result · InfoRow · NumberKeypad · ProgressBar · Tooltip · NotificationBadge · Agreement)는 2-3 PR · 9차 미팅에서 팀에 확인받고, 정해지면 `AGENTS.md` "확정된 기준" · `DESIGN.md`를 고친다.
- 2-3에서 사이트 위 메뉴에 메인 컬러(주황 기본 · 파랑 · 초록 · 빨강 · 노랑 · 보라 · 핑크 · 하늘)와 Light / Dark를 고르는 임시 미리보기를 넣었다(`src/styles/temp-theme.css`). 라운드 Small(`radius.base` 10) · Medium(16) · Large(20, Button · Badge · Checkbox · SegmentedControl · Counter · Tooltip은 완전히 둥글게, Small은 Chip · Calendar 날짜를 radius.md로)도 같은 메뉴에서 고른다(`src/styles/temp-tokens.css`). 다크모드는 MVP 밖이라 느낌만 보는 용도이고, 정식으로 할지는 9차 미팅에서 정한다. 사이트 설명 문구는 모두 "~한다"체로 쓴다.
- 7차 미팅에서 `docs/PATTERNS.md`의 `[결정 필요]` 3묶음은 규칙 담당이 정하기로 함. 새 화면 성격 5개를 확정했고, 상태 화면 버튼은 `button-outline-md`로 정했다. `button-outline-md`는 `DESIGN.md` v0.6에 추가했다.
- 규칙 문서 형식 통일은 `docs/CONVENTIONS.md` "MD 작성"을 따른다
- 4-2(`/ui-review`)가 머지되면 `AGENTS.md`에 두 가지를 더한다: 규칙 지도의 `docs/EVAL.md` 줄, "역할과 작업 범위"의 "화면 1개 = `screen/` 브랜치 1개"에 평가는 평가 브랜치 하나에 모은다는 예외. 두 브랜치가 같은 파일을 고치지 않게 4-2 뒤로 미뤘다.
- 6차 미팅에서 화면 상태를 정상 + 조건에 맞는 묶음(기다림 · 비어 있음 · 실패 · 이용 불가)으로 정함. 정의는 `docs/UX.md` "상태", 화면 성격별 장면은 `docs/PATTERNS.md` "화면 성격별 상태 장면"이 기준이다.
- 여러 단계 절차 규칙(`.claude/rules/`의 `session-start.md` · `git.md` · `notion.md`)은 4-x 스킬 작업 때 스킬로 옮긴다
- 피그마 연결(`use_figma`)은 피그마 서버에서 돌아 PC 글꼴(Pretendard)을 쓰지 못한다. 글자 스타일은 피그마 앱에서 `scripts/figma-text-styles` 플러그인으로 만든다.
- 4-x에서 `/pull` 스킬을 만들 때 스킬 안에서 `.claude/rules/sync.md`를 읽게 한다(`sync.md`는 `src/` 등을 다룰 때만 자동으로 읽혀서, 말로만 시키면 안 읽힐 수 있음). `/sync`는 2-2에서 반영했다.
- 7차 미팅에서 같은 내용은 한 곳에만 적기로 함. 규칙 · 작업 방식은 저장소(사람용 안내는 `README.md`), Notion에는 회의록 · 테스트 결과 · 일정 · 태스크만 둔다(`.claude/rules/docs.md` "문서 연결").
- Vercel은 무료(Hobby)로 쓰기 위해 한나 개인 계정에 프로젝트를 만들었다. 메인 주소는 `clickclick-design-system.vercel.app`이다. 참고할 점:
  - 미리보기 링크는 누구나 볼 수 있지만, Vercel 관리 화면(빌드 로그 · 설정 · 도메인)은 한나만 들어갈 수 있다. 빌드가 깨지면 한나에게 알린다.
  - 무료 요금제는 계정 주인이 아닌 사람의 커밋 배포를 막을 수 있다. 2-1이 머지된 뒤 처음 브랜치를 올리는 사람은 커밋 옆 Vercel 표시나 PR의 Vercel 댓글에 미리보기 링크가 생겼는지 보고, 안 생기면 한나에게 알린다.
  - 팀원도 관리해야 하면 Vercel 팀 계정(Pro, 유료)을 만들어 프로젝트를 옮긴다. 미리보기 주소 방식은 그대로다.
