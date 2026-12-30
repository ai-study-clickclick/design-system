---
name: generate-screen
description: 화면 요청(자연어)을 받아 브리프 → 구성 계획 → 사람 확인 → 기본 테마 프로토타입까지 만든다. 사용자가 "/generate-screen", "○○ 화면 만들어줘", "화면 하나 만들어 줘"라고 할 때 실행한다. 피그마는 만들지 않는다(확정 뒤 필요하면 `/sync`).
---

# /generate-screen

**사람에게 보이는 모든 글(질문 · 구성 계획 · 완료 알림)은 한국어로 쓴다. 진행 메모 · 묻는 이유는 쓰지 않는다.**

화면 요청을 프로토타입 화면으로 만드는 스킬이다. 규칙은 규칙 문서에 있고, 이 스킬은 순서와 만드는 방법만 정한다. 규칙이 바뀌면 규칙 문서만 고친다.

| 무엇 | 따르는 문서 |
| --- | --- |
| 브리프 · 질문 · 확인 | `docs/BRIEF.md` |
| 화면 성격 · 구성 · 상태 장면 | `docs/PATTERNS.md` |
| 동작 · 상태 · 로딩 | `docs/UX.md` |
| 화면 문구 | `docs/WRITING.md` |
| 값 · 컴포넌트 모양 · 사용 규칙 | `DESIGN.md` |
| 파일 · 폴더 · 브랜치 이름 | `docs/CONVENTIONS.md` "코드·피그마" · "Git" |
| 작업 범위 | `AGENTS.md` "역할과 작업 범위" |

## 1. 시작

1. 화면 작업이다. `AGENTS.md` "역할과 작업 범위"의 화면 작업 제한을 지킨다.
2. 브랜치를 정한다. `git switch main && git pull` 후 `screen/YYMMDD-topic` 브랜치를 만든다(`docs/CONVENTIONS.md` "Git"). 같은 이름이 이미 있으면 그 브랜치로 옮긴다.
   - `YYMMDD`는 요청을 받은 날이다. 작업 중 자정을 넘겨도 브리프 · 폴더 · 브랜치 이름을 모두 그 날짜로 맞춘다.
   - 스킬을 평가하는 중이면(사용자가 평가 브랜치에서 부름) 새 `screen/` 브랜치를 만들지 않고 지금 평가 브랜치에 둔다
3. `/brief`를 부른다. 질문까지 `docs/BRIEF.md`를 따르고, 브리프 확인은 2장의 구성 계획과 한 번에 받는다(`docs/BRIEF.md` "확인·확정·수정").

## 2. 구성 계획

브리프를 다 채웠으면 화면을 만들기 전에 구성 계획을 세운다

1. 화면 성격을 `docs/PATTERNS.md` "화면 성격"에서 하나 고른다. 기타면 "기타(지도)"처럼 괄호에 무엇인지 쓴다.
2. 아래 표 하나로 구성 계획을 쓴다. 자리는 위에서 아래 순서다. 구성은 `docs/PATTERNS.md` "화면 성격별 구성"을 따른다.

   ```markdown
   **화면 성격**: <성격>

   | 자리 | 두는 것 | 컴포넌트 |
   | --- | --- | --- |
   | 맨 위 | <화면 제목 · 뒤로가기 또는 닫기 · 오른쪽 행동> | Top bar |
   | 본문 | <위에서 아래로 들어갈 내용> | <컴포넌트> |
   | 맨 아래 | <하단 고정 버튼 이름 또는 "없음"> | Button `xl` |
   | 누르면 뜨는 것 | <확인 요청 · 고르기 시트 등, 없으면 "없음"> | Modal · Bottom sheet |

   **상태 장면**: <정상 · 기다림 · ... 장면마다 무엇을 보여 줄지 한 줄씩>
   ```

   - 상태 장면은 `docs/PATTERNS.md` "화면 성격별 상태 장면"의 그 성격 줄에서 고른다. 브리프 `scope`에 상태가 있으면 그것을 따른다.
   - 규칙상 다른 화면에서 보여 줄 장면(되돌릴 수 없는 제출의 실패 → 결과 화면 등)인데 그 화면이 `scope` 밖이면, 이 화면 어디에 어떻게 보여 줄지 상태 장면 줄에 적어 구성 계획과 함께 확인받는다
   - 기다림이 길어 지금 하는 일을 알려야 하면(`docs/UX.md` "로딩") 그 문장을 어디에 둘지 상태 장면 줄에 적는다
   - 컴포넌트는 MVP 37개와 `DESIGN.md`에 있는 것만 쓴다. 없는 것이 필요하면 브리프 단계에서 이미 물었다(`docs/BRIEF.md` "없는 컴포넌트가 필요할 때"). 새로 만들기로 했으면 "(임시)"를 붙인다.
   - 지도 · 동영상 · 사진처럼 실제 내용을 넣을 수 없는 영역은 "이미지 자리"로 적는다
3. 브리프 전체와 구성 계획을 함께 보여 주고 "이대로 만들까요?"를 글로 묻는다. 선택 창은 쓰지 않는다(`docs/BRIEF.md` "확인·확정·수정").
4. 고칠 것이 있으면 브리프와 구성 계획을 고쳐 바뀐 부분만 다시 확인받는다. 확인받으면 브리프를 저장한다(`docs/BRIEF.md` "확인·확정·수정"의 저장 알림 문장).

## 3. 만들기

확인받은 구성 계획 그대로 만든다. 계획에 없는 요소를 더하지 않는다.

**파일**

- 화면 하나 = 폴더 하나: `src/app/prototypes/YYMMDD-topic/page.tsx`. 이름은 브리프와 같다(`docs/CONVENTIONS.md` "코드·피그마").
- 맨 위에 `"use client"`, 그 아래 주석으로 브리프 경로 · 화면 성격 · 상태 장면을 적는다
- 새로 만든 임시 컴포넌트는 같은 폴더 안 파일로 둔다. `src/components/`에 넣지 않는다. 컴포넌트 바로 위 주석에 `// 이름(임시): 이유`를 적는다. 이 표시가 없으면 값 검사가 막는다.

**틀과 공통 배치**

- 화면은 `ScreenFrame`(`src/app/prototypes/screen-frame.tsx`)으로 감싼다. 상태 장면이 둘 이상이면 `states`에 장면 이름을 넘기고, 받은 이름에 맞는 장면을 그린다. 사람은 위 막대의 "상태 장면"으로 바꿔 본다.

  ```tsx
  const STATES = ["정상", "기다림", "실패"] as const;

  <ScreenFrame states={STATES}>
    {(state) => (
      <>
        <TopBar title="…" left={<TopBarBackButton />} />
        {state === "정상" && <Normal />}
        …
      </>
    )}
  </ScreenFrame>
  ```

- Top bar는 모든 장면에 그대로 둔다. 장면마다 바뀌는 것은 본문 자리다(`docs/PATTERNS.md` "상태 화면 구성").
- 본문은 `<main className="flex flex-1 flex-col">`로 감싼다. 남은 높이를 채워 상태 화면을 가운데에 둘 수 있다.
- 하단 고정 버튼은 `BottomFixed`(`src/app/prototypes/bottom-fixed.tsx`)에 넣고, 본문 맨 아래에 `BottomFixedSpacer`를 둔다. 버튼 2개의 너비 비율은 `ratio`로 고른다(`DESIGN.md` "Layout"의 하단 고정 영역). 채움 버튼 아래에 글자 버튼을 쌓으면 둘 다 `layout="stack"`이다.
- Top bar 바로 아래에 Tabs가 있으면 둘을 `ScrollHeader`(`src/app/prototypes/scroll-header.tsx`)로 감싼다
- 이미지 자리는 `ImageSlot`(`src/app/prototypes/image-slot.tsx`)을 쓴다. `label`에 무엇의 자리인지 쓰고, 지도면 `Map` 아이콘처럼 내용에 맞는 Lucide 아이콘을 넘긴다. 크기는 `aspect-4/3`처럼 비율로 정한다.
- 실패 · 비어 있음 · 이용 불가처럼 본문 전체를 바꾸는 장면은 `Result`를 본문 가운데보다 위에 둔다(`pb-(--result-screen-lift)`, 하단 고정 버튼이 없는 장면은 `pb-(--result-screen-lift-no-button)`). 버튼은 `docs/PATTERNS.md` "상태 화면 구성"을 따른다.

**값과 컴포넌트**

- 컴포넌트는 `src/components/ui/`에서 가져다 쓰고 고치지 않는다
- 색 · 간격 · 글자 · 라운드는 토큰 클래스만 쓴다. 대괄호 값 · Tailwind 기본 값은 쓰지 않는다(`docs/CONVENTIONS.md` "디자인 토큰"의 코드에서 쓰기).
- 없는 토큰 · 값이 필요하면 만들지 않고 멈춘다. "시스템 관리자에게 요청이 필요하다"고 알린다(`AGENTS.md` "역할과 작업 범위").
- 화면 문구는 `docs/WRITING.md`를 따른다. 브리프의 `strict`가 `true`면 "~합니다"로 쓴다.
- 화면 안 예시 내용(이름 · 금액 · 주소 등)은 지어낸 값으로 쓴다. 실제 회사 · 사람 · 계좌번호를 쓰지 않는다.
- 위험한 행동이 있으면 확인 요청이나 되돌리기를 함께 만든다(`docs/UX.md` "AI 작업 규칙")

## 4. 점검

1. `npx tsc --noEmit` · `npx eslint src/app/prototypes/YYMMDD-topic` · `npm run check:values -- src/app/prototypes/YYMMDD-topic`(직접 쓴 값 · 없는 토큰 · 새로 만든 부품)로 오류가 없는지 확인한다. 오류가 나면 고치고 다시 한다. 개발 서버가 켜져 있을 때 `npm run build`를 하면 서버 화면이 깨지므로, build가 꼭 필요하면 서버를 끄고 한 뒤 다시 켠다.
2. 개발 서버에서 `/prototypes/YYMMDD-topic`을 열어 상태 장면을 하나씩 바꿔 본다. 하단 고정 버튼이 마지막 내용을 가리지 않는지, 기준 크기(375 × 812)와 가장 좁은 기기(320)에서 글자가 넘치지 않는지 본다.
3. 구성 계획 표와 화면을 한 줄씩 맞춰 본다. 다르면 화면을 고친다.
4. `/ui-review`가 있으면 이어서 실행하라고 알린다. 없으면 `docs/PATTERNS.md` "Do's and Don'ts"의 화면 성격과 구성 · 상태 항목만 스스로 점검한다.

## 5. 고치기

화면을 보고 사람이 고칠 점을 말하면 고친 화면을 새 버전으로 만든다. 고치기 전 화면은 지우지 않고 남겨 비교한다.

1. 첫 화면을 고칠 때 `page.tsx`의 화면을 `v0-1.tsx`로 옮긴다. 버전 파일은 `STATES`(상태 장면 이름)와 `render(state)`를 내보낸다.
2. 고친 화면은 새 버전 파일(`v0-2.tsx` · `v0-3.tsx` …)로 만든다. 파일 맨 위 주석에 그 버전에서 바꾼 것을 한 줄로 적는다.
3. `page.tsx`는 버전을 `ScreenFrame` `versions`로 묶기만 한다. 버전마다 `author`(만든 사람, 예: "Claude · 요청 <owner>")와 `createdAt`(그 버전을 처음 커밋한 한국 시간, `YY.MM.DD HH:mm`)을 넣는다. 사람은 위 막대의 "버전"으로 바꿔 본다.

   ```tsx
   import * as v01 from "./v0-1";
   import * as v02 from "./v0-2";

   const BY = { author: "Claude · 요청 <owner>" };

   <ScreenFrame
     versions={[
       { name: "v0.1", states: v01.STATES, render: v01.render, ...BY, createdAt: "<YY.MM.DD HH:mm>" },
       { name: "v0.2", states: v02.STATES, render: v02.render, ...BY, createdAt: "<YY.MM.DD HH:mm>" },
     ]}
   />
   ```

4. 색을 "한 단계 연하게 · 진하게" 바꾸라고 하면 토큰 이름 순서만 보고 고르지 않는다. 후보 토큰의 실제 값을 `src/styles/tokens.css`에서 찾아 나란히 보여 주고 고른다.
5. 고친 뒤에도 4장 점검을 다시 한다. 커밋은 버전마다 한다(`feat(screen): <화면 이름> v0.2 - <바꾼 것 요약>`).

## 6. 끝내기

1. 브리프와 프로토타입을 커밋한다(`feat(screen): <화면 이름>`, `docs/CONVENTIONS.md` "Git")
2. push는 사용자가 "올려줘"라고 할 때만 한다(`.claude/rules/sync.md`). PR은 만들지 않는다(`AGENTS.md` "역할과 작업 범위").
3. 아래를 짧게 알린다
   - 만든 화면과 상태 장면
   - 로컬에서 보는 주소(`http://localhost:3000/prototypes/YYMMDD-topic`). push했으면 프로토타입 링크(`docs/CONVENTIONS.md` "코드·피그마"의 프로토타입 링크)
   - 피그마가 필요하면 확정 뒤 `/sync`로 만든다는 것
4. 여러 화면 요청이라 남은 화면이 있으면 `docs/BRIEF.md` "여러 화면 요청"대로 남은 화면 목록을 보여 주고 이어서 만들지 묻는다

## 하지 않는 것

- 피그마에 화면을 만들지 않는다. 피그마 Generated 화면은 확정 뒤 `/sync`로 만든다.
- `DESIGN.md` · `docs/` · `src/components/` · `src/styles/` · `.claude/` · 규칙 파일, `screen-frame.tsx` · `bottom-fixed.tsx` · `image-slot.tsx` · `scroll-header.tsx`를 고치지 않는다
- 다른 사람이 `owner`인 화면을 고치지 않는다
- 확인받지 않은 구성 계획으로 화면을 만들지 않는다
- 이 파일에 규칙을 따로 적지 않는다. 규칙이 바뀌면 해당 규칙 문서만 고친다.
