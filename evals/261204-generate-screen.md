# 261204 /generate-screen 첫 평가

- 무엇으로 돌렸나: `/generate-screen`(4-3 초안) · `docs/BRIEF.md` v0.6 · `docs/PATTERNS.md` v0.3, 평가 브랜치 `chore/eval-261203`(`feat/4-3-generate-screen`에서 만듦), main 커밋 `a3d0340`
- 모델 · 노력 수준: Claude Opus 계열 · 기본
- 시나리오: `docs/EVAL.md` #14(적금 해지) 하나. 상태 장면 ⚠️ 확인에서 사람이 장면 내용을 바꿔 답해 고정 시나리오가 아니라 자유 테스트에 가깝다
- 프로토타입: `/prototypes/261204-savings-cancel`. 위 막대 "버전"에서 v0.1(첫 결과) · v0.2(1차 피드백) · v0.3(2차 피드백) · v0.4(3차 피드백) · v0.5(4차 피드백) · v0.6(5차 피드백) · v0.7(6차 피드백) · v0.8(7차 피드백) · v0.9(8차) · v0.10(9차) · v0.11(10차) · v0.12(11차)를 바꿔 비교한다. 위 막대에 버전별 만든 사람 · 일시가 작게 보인다
- 주의: 공용 부품(TextButton 회색 · 하단 고정 위쪽 흐림 · Top bar 고정 · 시트 간격 · 최대 폭 540)을 고쳐서 v0.1 · v0.2도 그 부분은 새 모양으로 보인다. 각 버전 파일에는 화면 구성만 남아 있다

| # | 프로토타입 | 통과 못한 항목 | `/ui-review` 걸린 수 | 지난번과 비교 |
| --- | --- | --- | --- | --- |
| 14 | `/prototypes/261204-savings-cancel` v0.1 | 실패 장면이 "해지 실패"가 아니라 "받을 계좌 문제"(사람이 바꿈) · 아래 피드백 7개 | — (`/ui-review` 없음) | 처음 |


## 0. 한눈에 보기 (v0.1 → v0.12)

v0.1을 만든 뒤 사람 피드백 11번으로 v0.12까지 고쳤다. 아래 네 표가 요약이고, 버전별 상세는 1장, 넣을 규칙 전체는 3장이다.

### 0-1. 기존 규칙과 부딪히는 것 (먼저 정해야 함)

| # | 이번에 한 것 | 부딪히는 기존 규칙 | 정할 사람 |
| --- | --- | --- | --- |
| 1 | 화면 작업 중에 `src/components/ui`(BodyTitle 새로 · TooltipBubble 새로 · Select card · TextButton · Top bar · Bottom sheet · Divider)와 `DESIGN.md` · `docs/WRITING.md`를 고침 | `AGENTS.md` "역할과 작업 범위": 화면 작업 중에는 `DESIGN.md` · `docs/` · `src/components/`를 고치지 않고, 새 부품은 프로토타입 폴더 안에만 만든다 | 팀. 평가 브랜치라 관리자 작업으로 보고 PR로 나눌지 정함 |
| 2 | 최대 폭 480 → 540 | 1-2 팀 결정 "최대 480px"(`PROGRESS.md` 주의 사항) | 팀 |
| 3 | 내 계좌는 계좌번호 전체를 보임 | `docs/UX.md` "계좌번호 같은 민감 정보는 가려서 보여 준다" | UX 담당 + 팀(예외 문장 추가) |
| 4 | 기본 색표에 `gray-350`(#e6e7eb) 추가, `stroke.neutral-soft` 새로 → 26.12.08 한나 결정: 350 추가 안 함 · 300 그대로 · `gray-400`을 #dfe1e6으로 아주 조금 연하게, 카드 테두리는 `stroke.neutral-weak` | 기본 색표는 SEED 값을 따름. 카드 테두리는 `stroke.neutral-weak`(`DESIGN.md` "Elevation" · Card 값) | 1-2 담당(한나) + 팀 |
| 5 | 글자 14 · 굵기 600(계좌 카드 제목 · 시트 목록 제목 · 말풍선) | 글자는 `DESIGN.md` 글자 스타일 토큰만 쓴다. 14/600 스타일이 없음(label-md 700 · emphasis-md 500) | 1-2 담당 + 3-2 |
| 6 | 늘 보이는 말풍선(TooltipBubble) | `DESIGN.md` Tooltip은 "눌러서 여는 짧은 설명"만 정의 | 1-2 담당 |
| 7 | 하단 고정 영역 배경을 위 여백에서 투명 → 흰색으로 | `DESIGN.md` "Layout" 하단 고정 영역 "배경 `bg.layer-default`"(같은 표의 위쪽 흐림 줄은 고침, 배경 줄과 함께 다듬어야 함) | 1-2 담당 |
| 8 | `docs/WRITING.md`에 "같은 말 되풀이 금지" 추가 | 1-4 담당(예은) 문서 | 예은 확인 |
| 9 | stroke 이름 순서: `subtle`(약 #f4f4f4) · `muted`(약 #f0f0f0) · `soft`(#e6e7eb) · `weak`(#dcdee3) | 이름만 보면 muted가 weak보다 진해 보이지만 실제는 더 연함. "한 단계 연하게"를 이름으로 고르면 틀림(8차) | 1-2 담당 |

### 0-2. 이미 바꾼 문서 · 공용 값 (이 브랜치, 모든 버전에 보임)

| 무엇 | 바꾸기 전 → 후 | 어디 |
| --- | --- | --- |
| 글자 버튼 회색 | `fg.neutral-muted` → `fg.neutral-subtle` | `DESIGN.md` |
| 글자 버튼 눌림 면 | 좌우 4 → 12 | `text-button.tsx` |
| 최대 폭 | 480 → 540 | `DESIGN.md` |
| 굵은 구분선 | 8 → 10 | `DESIGN.md` |
| 하단 고정 흐림 | 없음 → 버튼 위 여백 12에서 투명 → 흰색 | `DESIGN.md` · `bottom-fixed.tsx` · `globals.css` |
| 말풍선 그림자 | 없음 → `shadow.bubble` 0 2px 10px 16%(지금 화면은 안 씀) | `DESIGN.md` |
| 카드형 입력 테두리 | 없음 → `stroke.neutral-soft` #e6e7eb | `DESIGN.md` |
| Top bar | 따라 올라감 → 위에 고정 | `top-bar.tsx` |
| 본문 제목 | 없음 → BodyTitle(page: 위 40 · 아래 32, section: 아래 12 · 오른쪽 `action`) | `body-title.tsx` |
| 말풍선 | 없음 → TooltipBubble(brandWeak · brandTint · floating · neutral, 안 여백 12/8, 글자 600) | `tooltip.tsx` |
| 아이콘 드롭다운 | 없음 → Select `variant="card"`(아이콘 + 2줄 · 화살표 · radius.lg · 시트 목록 사이 4 · 시트 아래 보조 행동) | `select.tsx` · 라이브러리 Inputs |
| 시트 손잡이 ~ 제목 | → 20 | `bottom-sheet.tsx` |
| Modal · 시트 위치 | 브라우저 창 → 기기 화면 안 | `portal-container.tsx` · `modal.tsx` · `bottom-sheet.tsx` |
| 탭 화면 헤더 | 없음 → ScrollHeader(아래로 스크롤하면 헤더만 숨음, 실제 탭 화면은 미확인) | `src/app/prototypes/scroll-header.tsx` |
| 프로토타입 위 막대 | 뒤로가기 · 화면 드롭다운 → 버전 드롭다운 + 상태 · 기기 화면 세그먼트(영어) · 만든 사람 · 일시, 여백 8 | `screen-frame.tsx` |
| 쓰기 규칙 | 같은 말 되풀이 금지 | `docs/WRITING.md` |

### 0-3. 아직 문서에 안 넣은 새 규칙 (넣을 곳)

| 규칙 | 넣을 곳 |
| --- | --- |
| 본문을 보여 주는 영역 · 입력 영역으로 나누고 사이 32 + 굵은 구분선 | `docs/PATTERNS.md` · `DESIGN.md` "Layout" |
| 진행 전 화면 큰 제목은 2줄 "<대상>을/를 / <행동>할게요", "~할까요?"는 확인 요청에만 | `docs/WRITING.md` 새 장 "본문 제목" |
| 금액 요약은 계산 값 → 구분선 → 결과를 맨 아래, 계산에 안 들어가는 값은 밖에 | `docs/PATTERNS.md` |
| 강조는 한 화면 1개의 연한 주황 말풍선, 크기가 아니라 색으로 | `DESIGN.md` Tooltip · `docs/UX.md` "의사결정과 신뢰" |
| 안내 문구는 회색, 강조는 대표 색 계열 | `docs/WRITING.md` 또는 `DESIGN.md` Typography |
| 기본값이 있는 계좌 · 카드는 아이콘 드롭다운(따로 "바꾸기" 버튼 없음), 기본값 없는 값은 입력칸 | `docs/UX.md` "어떤 입력 방식을 쓸지" · `DESIGN.md` Select |
| 계좌는 로고 + "은행 계좌번호" / 계좌 이름 2줄 | `docs/WRITING.md` 숫자 · 금액 |
| 되돌릴 수 없는 화면은 CTA 아래 회색 "다음에 할게요" | `docs/PATTERNS.md` · `DESIGN.md` 하단 고정 · `docs/WRITING.md` 버튼 |
| 버튼 이름은 맥락으로 분명하면 최대한 짧게 | `docs/WRITING.md` 버튼 |
| 시트 목록은 List item md, 시트 아래 보조 행동은 secondary md | `DESIGN.md` Bottom sheet |
| 로고 없을 때 첫 글자 + 이름으로 정한 색 5종 | `DESIGN.md` Avatar |
| Top bar 고정, 탭이 있으면 아래로 스크롤 때 헤더만 숨김 | `docs/PATTERNS.md` · `DESIGN.md` Top bar |
| 화면을 다시 만들면 `vX-Y.tsx`로 남기고 `versions`로 묶음 · 버전마다 만든 사람 · 일시 | `docs/CONVENTIONS.md` · `/generate-screen` |

### 0-4. 처음 제안에서 크게 바뀐 것

| 주제 | 처음(1차 제안) | 지금(v0.12) |
| --- | --- | --- |
| 손해 강조 | 회색 면 + 굵기만, 새 HighlightBox | 연한 주황 말풍선 한 문장, 색으로 강조(흰 면 + 그림자를 거쳐 되돌아옴) |
| 받을 계좌 바꾸기 | 카드 아래 "받을 계좌 바꾸기" 글자 버튼 | 버튼 없이 카드 자체가 드롭다운 |
| 카드 테두리 | `stroke.neutral-weak` | 새 중간 회색 `stroke.neutral-soft` |
| 말풍선 문구 | 제목 + 날짜 설명 2줄 | "만기까지 두면 42,000원 더 받을 수 있어요" 한 줄 |

---

## 1. v0.1 피드백 (사람 눈)

| # | 피드백 | v0.2에서 고친 것 |
| --- | --- | --- |
| 1 | 제목 · 금액 표 · 받을 계좌 영역이 붙어 있어 영역이 나뉘지 않음 | 영역 사이 32 + 큰 구역 사이 굵은 구분선 |
| 2 | 본문 큰 제목이 Top bar · 아래 내용과 붙어 있음. 본문 제목을 종류별 컴포넌트로 | `BodyTitle`(임시) page: Top bar와 24 · 아래 32, section: 아래 12 |
| 3 | 진행하기 전 화면의 제목은 2줄 문장형이 기본 | "딸깍 월급 모으기 적금을 / 해지할게요". 처음엔 "해지할까요?"였으나 확인 요청과 같은 질문이 두 번 나와 "~할게요"로 정함 |
| 4 | 금액 표에 강약이 없음. 계산 결과(받는 돈)는 맨 아래 + 위 구분선. 계산에 안 들어가는 줄어드는 이자는 따로 빼서 배경 면으로 강조. 꼭 알아야 할 것 · 도움 되는 것 · 알릴 혜택은 강조하되 과하지 않게 | 넣은 돈 · 이자 → 구분선 → 받는 돈(강조) → 강조 면 "이자를 42,000원 덜 받아요"(`HighlightBox`, 화면 안 임시) |
| 5 | 받을 계좌 정보가 너무 줄어 있음. 은행 로고 + 계좌번호 + 계좌 이름(가장 덜 중요)을 카드로, 아래 작은 "받을 계좌 바꾸기" → 시트에서 연결 계좌 고르기 + 다른 계좌 추가하기. 꼭 골라야 하는 값과 바꿀 수 있는 값은 다른 UI로 | 계좌 카드(Avatar 자리에 은행 로고) + 작은 글자 버튼 + Bottom sheet(목록 + "다른 계좌 추가하기") |
| 6 | 보여 주는 영역(금액)과 입력 영역(받을 계좌) 구분 | 굵은 구분선 + 위아래 32 |
| 7 | 취소하려면 Top bar 뒤로가기뿐이라 불친절. 하단 꽉 찬 버튼 아래 회색 작은 글자 버튼 "다음에 할게요"를 버튼 배치로 추가 | `BottomFixed layout="stack"` + `TextButton` neutral(회색) |

프로토타입 틀 피드백

- 위 막대에서 뒤로가기 · 화면 이동 드롭다운을 뺌(왼쪽 메뉴로 이동)
- "기기 화면" 드롭다운 추가: 없음 · 상태 바 + 홈 표시줄 · Chrome 브라우저(주소 막대 + 아래 도구 막대로 세로가 줄어듦)
- 상태 장면 오른쪽에 "버전" 드롭다운 추가

## 1-2. v0.2 피드백 (사람 눈, 2차)

| # | 피드백 | v0.3에서 고친 것 |
| --- | --- | --- |
| 1 | "이자를 덜 받아요"를 말풍선으로. 꼬리가 오른쪽 받는 돈 금액을 가리키게, 제목 글자는 한 단계 작게, 면은 주황 연한 색 · 제목은 주황 | `TooltipBubble`(tone brandWeak, 꼬리 위 · 오른쪽) 추가, 제목 label 크기 + `fg.brand` |
| 2 | 안내 문구는 회색, 강조는 대표 색 계열. 강조는 크기가 아니라 색으로 | 말풍선 설명은 회색, 제목만 주황 |
| 3 | "받을 계좌 바꾸기" → "계좌 바꾸기". 뜻이 분명하면 버튼 이름은 최대한 짧게 | 이름 변경 |
| 4 | "계좌 바꾸기"를 "받을 계좌" 제목 줄 오른쪽 끝에 | `BodyTitle` section에 `action` 자리 추가 |
| 5 | "계좌 바꾸기" · "다음에 할게요" 글자를 한 단계 연하게 | `DESIGN.md` text-button neutralColor `fg.neutral-muted` → `fg.neutral-subtle` |
| 6 | 시트 목록 "딸깍은행 1002…" 글자를 한 단계 작게 | 시트 목록 ListItem `size="md"` |
| 7 | "다른 계좌 추가하기"는 꽉 찬 폭이되 CTA가 아니니 작게 | secondary `size="md"` + 아이콘 16 |
| 8 | 하단 CTA 영역이 흰색으로 뚝 잘림 → 위쪽을 자연스럽게 흐리게. 디자인 가이드에 반영 | `BottomFixed` 위 24 흐림, `DESIGN.md` "하단 고정 영역" 표에 "위쪽 흐림" 줄 추가 |
| 9 | 은행 로고를 랜덤 색으로 | `BankLogo`(화면 안 임시): 은행 이름에 따라 색 5종 중 하나, 같은 은행은 같은 색 |
| 10 | Surface Duo(540)는 좌우 여백 없이 꽉 차게 | `DESIGN.md` `space.screen-max` 480 → 540 |
| 11 | 헤더는 기본 고정. 헤더 아래 탭이 있으면 아래로 스크롤 때 헤더만 숨고 탭은 남고, 위로 스크롤하면 다 보임 | `TopBar` sticky 기본, 탭 화면용 `ScrollHeader`(프로토타입 공용, 임시) 추가. 이 화면엔 탭이 없어 실제 탭 화면에서는 아직 확인 못 함 |
| 12 | 프로토타입 위 막대 드롭다운에 크기 입력칸처럼 테두리, 높이를 입력칸과 같게 | `ScreenFrame` 드롭다운 h 32 + 테두리 |
| 13 | 시트 손잡이와 제목 사이를 더 띄움 | `BottomSheet` 제목 위 20 |

## 1-3. v0.3 피드백 (사람 눈, 3차)

| # | 피드백 | v0.4에서 고친 것 |
| --- | --- | --- |
| 1 | "계좌 바꾸기" 버튼을 지우고, 받을 계좌 카드 오른쪽에 화살표를 넣어 카드 자체가 드롭다운처럼 보이게 | 받을 계좌를 `Select variant="card"`로 바꿈. 카드 전체를 누르면 시트가 열린다 |
| 2 | 드롭다운 컴포넌트에 아이콘 + 글자가 있는 드롭다운을 추가 | `Select`에 `variant="card"`(임시) 추가: 옵션에 `icon` · `description`, 시트 맨 아래 `sheetFooter`. 라이브러리 Inputs > Select에 예시 추가 |

## 1-4. v0.4 피드백 (사람 눈, 4차)

| # | 피드백 | v0.5에서 고친 것 |
| --- | --- | --- |
| 1 | Top bar와 큰 제목 사이 40 | `BodyTitle` page 위 24 → 40(공용이라 모든 버전에 보임) |
| 2 | 받을 계좌 카드 테두리 한 단계 연하게 | Select card 테두리 `stroke.neutral-weak` → `stroke.neutral-subtle`(포커스 · 오류는 그대로) |
| 3 | 받을 계좌 카드 제목 한 단계 작게 | Select card 주인 줄 label-base 16 → label-md 14 |
| 4 | 말풍선을 흰 면 + 그림자로, 폭은 화면 2/3에 오른쪽 붙임, 모서리 한 단계 둥글게 | `TooltipBubble` tone `floating`(bg.layer-floating · shadow s2 · radius.md) 추가, 이 화면은 `w-2/3` 오른쪽 정렬 |

## 1-5. v0.5 피드백 (사람 눈, 5차)

| # | 피드백 | v0.6에서 고친 것 |
| --- | --- | --- |
| 1 | CTA 아래 글자 버튼 눌림 면 좌우를 더 넓게 | `TextButton` 눌림 면 좌우 4 → 12(공용) |
| 2 | 기기 화면 없음일 때 헤더가 위에 붙어 보임, 크기가 일반적인지 | 그대로 둠. Top bar 44는 iOS 내비게이션 바 기본 높이이고, "Default"는 상태 바를 그리지 않는 모드라 화면 맨 위에 붙는 것이 맞음 |
| 3 | 받을 계좌 테두리 원래대로 진하게 | 4차의 `stroke.neutral-subtle`을 되돌림(입력칸과 같은 `stroke.neutral-weak`) |
| 4 | 말풍선을 금액에 더 붙이고 그림자 진하게 | 위 간격 16 → 8, 그림자 s2 → s3 |
| 5 | 상태 바 · 홈 표시줄 높이를 iOS 실제 값으로, 이름을 Default · Status · Browser로, 상태 아이콘을 실제 아이폰처럼 | 높이는 iPhone 13 mini 기준(상태 바 50 · 홈 표시줄 34)이 맞아 그대로. 이름 영어로 바꿈, 셀룰러 막대 · Wi-Fi · 배터리를 iOS 모양으로 다시 그림 |
| 6 | 굵은 구분선을 조금 더 두껍게 | `DESIGN.md` Divider thick 8 → 10 |
| 7 | 계좌 카드 제목 · 시트 목록 제목 굵기를 중간으로 | 둘 다 14 · 굵기 600(토큰 글자 스타일에 없는 조합, 정식 반영 때 스타일 추가 필요) |
| 8 | 말풍선 폭 3/4, 글자 오른쪽 정렬 | 반영 |
| 9 | 금액 표에 적금 시작일 · 만기 예정일, 말풍선 문구는 날짜 빼고 "만기까지 두면" | 표 맨 위에 두 줄 추가, 문구 변경 |

## 1-6. v0.6 피드백 (사람 눈, 6차)

| # | 피드백 | v0.7에서 고친 것 |
| --- | --- | --- |
| 1 | 테두리 회색은 지금(`stroke.neutral-weak`)대로 | 그대로. 사이 값 토큰은 없음(기본 색표 gray-300만 있음) |
| 2 | 위 막대: 상태 장면 · 기기 화면을 세그먼트로, 글자는 영어, 버전 드롭다운을 맨 앞으로, 좁아지면 버전 · 상태 · 기기 화면이 한 줄에 남게 | 버전 → 상태(Normal · Loading · Error) → 기기 화면(Default · Status · Browser). 좁아지면 기기 크기 · 폭 × 높이가 아래 줄로 내려감 |
| 3 | 버튼 뒤 흐림의 흰 부분이 두꺼움. 버튼 바로 위부터 투명해지게 | 영역 위 24 흐림을 없애고, 영역의 위 여백 12를 투명 → 배경색으로. 버튼 위 끝부터 배경색 |
| 4 | 그림자는 넓게가 아니라 이전(s2) 크기에서 조금 더 진하게, 말풍선 전용 값으로 | `DESIGN.md` 새 토큰 `shadow.bubble` 0 2px 10px rgba(0,0,0,0.16) |
| 5 | 말풍선 폭은 글자만큼(hug), 문구는 "만기까지 두면 이자를 / 42,000원 더 받을 수 있어요" 주황 한 문장만 | 반영. 설명 줄 없앰 |
| 6 | 말풍선 안에 같은 말이 되풀이됨. 같은 말을 되풀이하지 말고 간결하게 쓰는 규칙을 `WRITING.md`에 | `docs/WRITING.md` "문장 기본" 표 · 예시 · Do's and Don'ts "문장"에 추가(이 브랜치에서 반영, 1-4 담당 예은 확인 필요) |

## 1-7. v0.7 피드백 (사람 눈, 7차)

| # | 피드백 | v0.8에서 고친 것 |
| --- | --- | --- |
| 1 | 말풍선 그림자를 빼고 연한 주황 면으로 | `TooltipBubble` tone `brandWeak`(그림자 없음), 모서리는 radius.md 유지 |
| 2 | 문구를 1줄로 | "만기까지 두면 이자를 42,000원 더 받을 수 있어요" 한 줄(폭 375에서 한 줄, 더 좁으면 줄바꿈) |

## 1-8. v0.8 피드백 (사람 눈, 8차)

| # | 피드백 | v0.9에서 고친 것 |
| --- | --- | --- |
| 1 | 카드 테두리를 지금 회색과 연한 회색 사이로. 있는 `#f0f0f0`(stroke.neutral-muted)을 왜 안 썼나 | Select card 테두리 `stroke.neutral-muted`. AI가 4차에서 "한 단계 연하게"를 토큰 이름 순서로만 골라(subtle) 실제 색을 비교하지 않았음 |

## 1-9. v0.9 피드백 (사람 눈, 9차)

| # | 피드백 | v0.10에서 고친 것 |
| --- | --- | --- |
| 1 | 말풍선 연한 주황 면을 한 단계만 진하게 | `bg.brand-weak`(brand-100 #fff2ec) → `bg.brand-tint`(brand-200 #ffe8db). `TooltipBubble` tone `brandTint` 추가 |

## 1-10. v0.10 피드백 (사람 눈, 10차)

| # | 피드백 | v0.11에서 고친 것 |
| --- | --- | --- |
| 1 | 카드 테두리 `stroke.neutral-muted`(약 #f0f0f0)는 너무 연함. `stroke.neutral-weak`(#dcdee3)와의 사이 회색을 새로 | `DESIGN.md` 임시 `palette.gray-350` #e6e7eb + `stroke.neutral-soft` 추가, Select card 테두리에 씀 |
| 2 | 말풍선 글자 한 단계 얇게 · 안 여백 줄이기 · 면 다시 연한 색 · 금액과 조금 더 띄우기 | 글자 700 → 600, 안 여백 16/12 → 12/8, 면 `bg.brand-weak`, 금액과 간격 8 → 12 |

## 1-11. v0.11 피드백 (사람 눈, 11차)

| # | 피드백 | v0.12에서 고친 것 |
| --- | --- | --- |
| 1 | 말풍선 모서리 한 단계 덜 둥글게 | radius.md → radius.sm |
| 2 | 받을 계좌 카드 모서리 한 단계 더 둥글게 | Select card radius.md → radius.lg(공용) |
| 3 | 시트 목록 사이 조금 더 띄우기 | Select card 시트 목록 사이 4 |
| 4 | 말풍선 "이자를" 빼기 | "만기까지 두면 42,000원 더 받을 수 있어요" |

## 2. 스킬 · 규칙이 불분명했던 곳

| # | 어디서 | 문제 | 제안 |
| --- | --- | --- | --- |
| 1 | `/generate-screen` "시작" | 늘 main에서 `screen/` 브랜치를 만들라고 해서 평가 브랜치와 충돌 | 평가 중이면 평가 브랜치에 둔다는 예외 |
| 2 | 파일 이름 날짜 | 자정을 넘겨 브리프는 261204, 브랜치는 eval-261203 | 기준 날짜(요청을 받은 날)를 정함 |
| 3 | 상태 장면 | 되돌릴 수 없는 제출의 실패는 결과 화면으로 보내는데, 범위가 "이 화면만"이면 그릴 곳이 없음 | 결과 화면이 범위 밖일 때 실패를 그릴 곳을 정함 |
| 4 | 기다림 | 4초 넘는 제출의 "지금 하는 일" 문장을 둘 자리가 없음 | 자리 · 컴포넌트를 정함 |
| 5 | 구성 계획 표 | 맨 위 · 본문 · 맨 아래뿐이라 Modal · Bottom sheet 줄이 없음 | "누르면 뜨는 것" 줄 추가 |
| 6 | 확인 요청 버튼 | 취소 · 실행 버튼 variant 규칙 없음 | `DESIGN.md`에 정함 |
| 7 | 프로토타입 틀 | Modal · Bottom sheet가 기기 화면이 아니라 브라우저 창에 뜸 | 고침: `PortalContainerProvider`로 기기 화면 안에 붙임 |
| 8 | 점검 | 개발 서버가 켜진 채 `npm run build`를 하면 서버 화면이 깨짐 | 점검 순서에 서버 재시작을 넣음 |
| 9 | ⚠️ 확인 | 사람이 추천과 다른 답을 직접 쓰면 브리프에 어떻게 적을지 없음 | 예시 추가 |
| 10 | 고치기 | 피드백으로 화면을 다시 만들 때 이전 화면을 남기는 방법이 없음 | 버전 파일(`v0-1.tsx` · `v0-2.tsx`)로 남기고 `ScreenFrame` `versions`로 비교 |
| 11 | 계좌번호 표시 | 피드백 5는 계좌번호 전체를 보이라는데 `docs/UX.md` "의사결정과 신뢰"는 계좌번호를 가려서 보여 주라고 함 | 정함: 내 계좌(받을 계좌 등)는 예외로 전체를 보인다 |
| 12 | 확인 요청 중복 | 큰 제목이 "해지할까요?"라 확인 요청 제목과 같은 질문을 두 번 함 | 정함: 큰 제목을 "~할게요"로, 확인 요청은 "~할까요?" 그대로 |
| 13 | 색 단계 | "한 단계 연하게" 같은 요청에 토큰 이름 순서만 보고 골라 실제 색 차이를 확인하지 않음. stroke 이름(subtle · weak · muted)이 밝기 순서와 맞지 않음 | 스킬에 "색을 바꿀 때 후보 토큰의 실제 값을 나란히 보고 고른다" 추가, stroke 이름 순서는 1-2에서 점검 |

## 3. 고정 규칙으로 넣을 곳 (제안, 아직 규칙 문서에 넣지 않음)

1차 · 2차 피드백을 합친 전체 목록이다. "상태"는 새 규칙 / 1차 제안을 바꿈 / 이미 반영(이 브랜치에서 `DESIGN.md`를 고침) 중 하나다.

### 3-1. 새 규칙

| # | 피드백 | 문서 · 장 | 넣을 규칙 | 상태 |
| --- | --- | --- | --- | --- |
| 1 | 1차 1 · 6 영역 구분 | `docs/PATTERNS.md` "모든 화면에 공통" · "화면 성격별 본문과 주요 행동", `DESIGN.md` "Layout" | 본문은 보여 주는 영역 · 입력 영역처럼 성격이 다른 영역으로 나눈다. 영역 사이는 32(`space.section`), 보여 주기 → 입력으로 바뀌는 곳은 Divider thick | 새 규칙 |
| 2 | 1차 2 본문 제목 | `DESIGN.md` "MVP 컴포넌트"(39개로) · "컴포넌트 값", `AGENTS.md` "확정된 기준" MVP 목록, `docs/PATTERNS.md` "모든 화면에 공통" | BodyTitle page(title-lg, Top bar와 40 · 아래 32) · section(title-sm, 아래 12). 큰 제목은 한 화면에 1개. section 제목 줄 오른쪽 끝에 작은 글자 버튼(`action`)을 둘 수 있다 | 새 규칙(2차 4로 `action` 더함) |
| 3 | 1차 3 2줄 문장형 | `docs/WRITING.md` 새 장 "본문 제목" | 진행하기 전 화면의 큰 제목은 "<대상>을/를" + 줄바꿈 + "<행동>할게요". 묻는 말 "~할까요?"는 실행 직전 확인 요청에만 쓴다 | 새 규칙 |
| 4 | 1차 4 계산 순서 | `docs/PATTERNS.md` "화면 성격별 본문과 주요 행동" | 금액 요약은 계산에 들어가는 값 → 구분선 → 결과(InfoRow emphasis)를 맨 아래에 둔다. 계산에 들어가지 않는 값은 요약 밖에 따로 둔다 | 새 규칙 |
| 5 | 1차 5 고르기 · 바꾸기 | `docs/UX.md` "어떤 입력 방식을 쓸지", `DESIGN.md` "MVP 컴포넌트" · "컴포넌트별 사용 규칙"(Select) | 꼭 골라야 하는 값(기본값 없음)은 입력칸(Select box). 로고 · 보조 정보가 있고 기본값이 있는 값(계좌 · 카드)은 Select card(앞 아이콘 + 글자 2줄 + 오른쪽 화살표)로 다 보여 주고, 누르면 Bottom sheet(같은 아이콘의 List item md 목록 + 맨 아래 "다른 ○○ 추가하기"). 따로 "바꾸기" 버튼을 두지 않는다 | 1차 제안을 바꿈(2차: 제목 줄 오른쪽 버튼 → 3차: 카드형 드롭다운) |
| 6 | 1차 5 계좌 표시 · 결정 11 | `docs/WRITING.md` "숫자 · 날짜 · 시간 · 금액", `docs/UX.md` "의사결정과 신뢰" | 계좌는 은행 로고 + "은행 계좌번호"를 주인 줄, 계좌 이름을 보조 줄로. 가림 규칙에 "내 계좌는 전체를 보인다" 예외 | 새 규칙 |
| 7 | 1차 7 나가는 길 | `docs/PATTERNS.md` "모든 화면에 공통" 맨 아래 줄, `DESIGN.md` "Layout" 하단 고정 영역, `docs/WRITING.md` "버튼 · 링크 이름" | 되돌릴 수 없는 행동을 하는 화면은 채움 버튼 아래 회색 글자 버튼으로 하지 않고 나가는 길을 둔다(사이 4, 누르는 높이 44). 이름은 "다음에 할게요"처럼 남는 결과를 말한다 | 새 규칙 |
| 8 | 2차 2 강조는 색으로 | `docs/WRITING.md` 또는 `DESIGN.md` "Typography" Do's and Don'ts | 안내 문구는 회색(`fg.neutral-subtle`), 강조할 말은 대표 색 계열(`fg.brand`). 강조하려고 글자를 키우지 않는다 | 새 규칙 |
| 9 | 2차 3 버튼 이름 | `docs/WRITING.md` "버튼 · 링크 이름" | 화면 맥락으로 대상이 분명하면 버튼 이름은 최대한 짧게 쓴다("받을 계좌 바꾸기" → "계좌 바꾸기") | 새 규칙 |
| 10 | 2차 6 · 7 시트 안 크기 | `DESIGN.md` "컴포넌트별 사용 규칙"(Bottom sheet · List item · Button) | 시트 안 고르기 목록은 List item `md`. 시트 맨 아래 보조 행동("다른 ○○ 추가하기")은 꽉 찬 폭 secondary `md`로 CTA보다 약하게 | 새 규칙 |
| 11 | 2차 9 로고 자리 | `DESIGN.md` "컴포넌트별 사용 규칙"(Avatar) | 실제 로고가 없을 때는 Avatar에 첫 글자 + 색 5종(brand · informative · positive · warning · critical의 weak 면 + contrast 글자) 중 이름으로 정한 하나. 같은 이름은 늘 같은 색 | 새 규칙(정식 컴포넌트로 만들지는 3-2에서) |
| 12 | 2차 11 헤더 고정 | `docs/PATTERNS.md` "모든 화면에 공통" 맨 위 줄, `DESIGN.md` "컴포넌트 값"(Top bar) | Top bar는 기본으로 화면 위에 고정한다. 바로 아래에 Tabs가 있으면 아래로 스크롤할 때 Top bar만 숨고 Tabs는 남고, 위로 스크롤하면 다시 다 보인다. 정식 컴포넌트 여부(`ScrollHeader`)는 3-2에서 | 새 규칙 |
| 13 | 틀 · 버전 | `docs/CONVENTIONS.md` "파일 위치" · "코드·피그마", `/generate-screen` "끝내기" | 화면을 다시 만들면 이전 화면을 `vX-Y.tsx`로 남기고 `page.tsx`가 `ScreenFrame` `versions`로 묶는다 | 새 규칙 |

### 3-2. 1차 제안에서 바뀐 것

| # | 1차 제안 | 바뀐 규칙 | 이유 |
| --- | --- | --- | --- |
| 1 | 강조 면: 배경 `bg.neutral-weak`, 색 글자 없이 굵기로만, 새 컴포넌트 HighlightBox | 강조는 늘 보이는 말풍선(`TooltipBubble` brandWeak): 연한 주황 면 `bg.brand-weak` · 그림자 없음 · radius.sm · 안 여백 12/8 · 글자 14/600 `fg.brand-contrast` 한 문장 · 오른쪽 정렬 · 폭은 글자만큼. 가리키는 값 바로 아래 12, 그 값 쪽 끝에 붙이고 꼬리로 가리킨다. 한 화면에 1개, 꼭 알아야 할 손해 · 조건 · 도움 되는 정보 · 혜택만. `DESIGN.md` Tooltip에 "말풍선형(늘 보이는)"을 더하고 HighlightBox는 만들지 않는다 | 2차~11차(연한 주황 → 흰 면 + 그림자 → 다시 연한 주황, 2줄 → 1줄) |
| 2 | "○○ 바꾸기" 글자 버튼은 카드 아래 | 버튼 없이 카드 자체를 드롭다운으로(Select card). `BodyTitle` `action` 자리는 다른 쓰임을 위해 남긴다 | 2차 4 → 3차 1 |
| 3 | "받을 계좌 바꾸기" | "계좌 바꾸기"(버튼 이름 짧게 규칙은 3-1 #9로 남음, 이 버튼은 3차에서 없앰) | 2차 3 |

### 3-3. 이 브랜치에서 이미 고친 규칙 문서 · 공용 부품

정식 반영은 시스템 관리자 PR에서 다시 확인한다. `DESIGN.md`를 고쳤으니 그 PR에서 버전을 올린다.

| 무엇 | 어디 | 바뀐 값 |
| --- | --- | --- |
| 글자 버튼 회색 | `DESIGN.md` text-button `neutralColor` | `fg.neutral-muted` → `fg.neutral-subtle`(한 단계 연하게) |
| 최대 폭 | `DESIGN.md` `space.screen-max` · "Layout" | 480 → 540(Surface Duo까지 꽉 차게). 1-2 팀 결정(최대 480px, `PROGRESS.md` 주의 사항)을 바꾸는 것이라 팀 확인이 필요하다 |
| 하단 고정 위쪽 흐림 | `DESIGN.md` "Layout" 하단 고정 영역 표, `bottom-fixed.tsx` · `globals.css` `--bottom-fixed-fade` | 영역 위 여백 12를 투명 → `bg.layer-default`, 버튼 위 끝부터 배경색 |
| 말풍선 그림자 | `DESIGN.md` shadows · "Elevation & Depth" | 새 토큰 `shadow.bubble`(6차). 7차에서 말풍선이 연한 주황 면으로 바뀌어 지금은 floating tone만 씀. 정식 반영 때 둘지 정함 |
| 같은 말 되풀이 금지 | `docs/WRITING.md` "문장 기본" · Do's and Don'ts | 새 규칙 |
| Top bar 고정 | `top-bar.tsx` | `relative` → `sticky top-0` |
| 시트 손잡이 ~ 제목 | `bottom-sheet.tsx` | 제목 위 20. `DESIGN.md` Bottom sheet 값에 아직 없음 → 넣어야 함 |
| 말풍선 | `tooltip.tsx` `TooltipBubble` | 새로 추가(임시). `DESIGN.md` Tooltip 쓰임에 더해야 함 |
| 본문 제목 | `body-title.tsx` | `action` 자리 추가 |
| 글자 버튼 눌림 면 | `text-button.tsx` | 좌우 4 → 12 |
| 굵은 구분선 | `DESIGN.md` divider `thickHeight` | 8 → 10 |
| 카드형 입력 테두리 | `DESIGN.md` `palette.gray-350` · `stroke.neutral-soft`(임시) | 새 값 #e6e7eb. 기본 색표에 단계를 더하는 것이라 정식 반영 때 팀 확인 필요 |
| 아이콘 드롭다운 | `select.tsx` · 라이브러리 Inputs | `variant="card"` · 옵션 `icon` · `description` · `sheetFooter` 추가(임시). `DESIGN.md` Select 값에 더해야 함 |
| 탭 화면 헤더 | `src/app/prototypes/scroll-header.tsx` | 새로 추가(임시, 실제 탭 화면에서 아직 확인 안 함) |
| 프로토타입 드롭다운 | `screen-frame.tsx` | 높이 32 + 테두리(크기 입력칸과 같게) |
