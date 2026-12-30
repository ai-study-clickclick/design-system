---
version: alpha
name: clickclick-design-system
description: "딸깍딸깍 디자인 시스템의 디자인 값 원본. YAML 토큰이 원본이고 본문은 쓰는 법이다. 앱 화면(모바일), 라이트 모드, 기본 테마는 주황. 값은 SEED 기준이며 주황 CTA, 비활성 글자색, Button md 높이, 회색 톤이 다르다"

# 토큰 이름은 docs/CONVENTIONS.md "디자인 토큰"을 따른다
# 1단 palette.* → 2단 쓰임새(bg.*, fg.*, stroke.*). 화면·컴포넌트에는 쓰임새 이름만 쓴다
# 점이 들어간 키는 따옴표로 감싼다
colors:
  # ── 1단: 기본 색표 (값은 SEED 팔레트, 회색만 톤 정리, 라이트 모드) ──
  # 이름 `orange` = SEED `carrot`의 값. 50 단계는 없다. 회색 톤 정리 외에는 이 색표 값을 바꾸지 않는다. 브랜드 색은 테마의 brand.primary로만 바꾼다
  # gray
  # 회색 톤 정리: SEED 값에서 밝기는 그대로 두고 OKLCH 색조 258° 고정 · 채도를 밝은 쪽에서 어두운 쪽으로 고르게 맞춤. 400만 SEED보다 조금 연하게(#dcdee3 → #dfe1e6), 350은 추가 안 함
  "palette.gray-00": "#ffffff"
  "palette.gray-100": "#f7f8fa"
  "palette.gray-200": "#f3f4f6"
  "palette.gray-300": "#edeff2"
  "palette.gray-400": "#dfe1e6"
  "palette.gray-500": "#d0d3d9"
  "palette.gray-600": "#afb3ba"
  "palette.gray-700": "#868b94"
  "palette.gray-800": "#575d67"
  "palette.gray-900": "#2b3038"
  "palette.gray-1000": "#191c21"
  # orange (SEED carrot)
  "palette.orange-100": "#fff2ec"
  "palette.orange-200": "#ffe8db"
  "palette.orange-300": "#ffd5c0"
  "palette.orange-400": "#ffb999"
  "palette.orange-500": "#ff9364"
  "palette.orange-600": "#ff6600"
  "palette.orange-700": "#e14d00"
  "palette.orange-800": "#b93901"
  "palette.orange-900": "#862b00"
  "palette.orange-1000": "#471601"
  # 브랜드 색 단계: 테마 프리셋의 brand.primary에서 /sync가 자동 생성(OKLCH). 기본 테마에서는 주황 단계를 그대로 가리킨다
  "palette.brand-100": "{colors.palette.orange-100}"
  "palette.brand-200": "{colors.palette.orange-200}"
  "palette.brand-300": "{colors.palette.orange-300}"
  "palette.brand-400": "{colors.palette.orange-400}"
  "palette.brand-500": "{colors.palette.orange-500}"
  "palette.brand-600": "{colors.palette.orange-600}"
  "palette.brand-700": "{colors.palette.orange-700}"
  "palette.brand-800": "{colors.palette.orange-800}"
  "palette.brand-900": "{colors.palette.orange-900}"
  # blue
  "palette.blue-100": "#eff6ff"
  "palette.blue-200": "#e2edfc"
  "palette.blue-300": "#cbdffa"
  "palette.blue-400": "#aacefd"
  "palette.blue-500": "#85b8fd"
  "palette.blue-600": "#5e98fe"
  "palette.blue-700": "#217cf9"
  "palette.blue-800": "#135fcd"
  "palette.blue-900": "#0b4596"
  "palette.blue-1000": "#032451"
  # red
  "palette.red-100": "#fdf0f0"
  "palette.red-200": "#fde7e7"
  "palette.red-300": "#fed4d2"
  "palette.red-400": "#feb7b3"
  "palette.red-500": "#fe928d"
  "palette.red-600": "#fc6a66"
  "palette.red-700": "#fa342c"
  "palette.red-800": "#ca1d13"
  "palette.red-900": "#921708"
  "palette.red-1000": "#4a1209"
  # green
  "palette.green-100": "#edfaf6"
  "palette.green-200": "#d9f6e9"
  "palette.green-300": "#b9e9d2"
  "palette.green-400": "#7ddcb3"
  "palette.green-500": "#42c593"
  "palette.green-600": "#10ab7d"
  "palette.green-700": "#079171"
  "palette.green-800": "#00745f"
  "palette.green-900": "#075445"
  "palette.green-1000": "#0a2b24"
  # yellow
  "palette.yellow-100": "#fff7de"
  "palette.yellow-200": "#fdefb9"
  "palette.yellow-300": "#fbdc65"
  "palette.yellow-400": "#e9c647"
  "palette.yellow-500": "#d4ab28"
  "palette.yellow-600": "#c49725"
  "palette.yellow-700": "#9b7821"
  "palette.yellow-800": "#755b22"
  "palette.yellow-900": "#4f3e1f"
  "palette.yellow-1000": "#2c2512"
  # 고정색 (라이트·다크 같음). SEED static-black-alpha
  "palette.static-black-alpha-100": "#00000007"
  "palette.static-black-alpha-200": "#0000000c"
  "palette.static-black-alpha-300": "#00000010"
  "palette.static-black-alpha-500": "#0000002c"
  "palette.static-black-alpha-700": "#00000074"
  "palette.static-black-alpha-900": "#000000d0"
  "palette.static-white": "#ffffff"
  "palette.static-white-alpha-300": "#ffffff2e"   # Spinner staticWhite 트랙
  "palette.static-white-alpha-400": "#ffffff47"   # 어두운 면 위 흰 막 버튼 눌림

  # ── 대표 컬러 ──
  "brand.primary": "{colors.palette.orange-600}"
  primary: "{colors.brand.primary}"   # Stitch 린트가 요구하는 이름. brand.primary와 같은 값

  # ── 2단: 쓰임새 이름. 이름과 가리키는 단계 모두 SEED 색 역할 표 그대로 ──
  # 배경 bg.*
  "bg.brand-solid": "{colors.palette.brand-600}"
  "bg.brand-solid-pressed": "{colors.palette.brand-700}"
  "bg.brand-weak": "{colors.palette.brand-100}"
  "bg.brand-weak-pressed": "{colors.palette.brand-200}"
  "bg.brand-track": "{colors.palette.brand-200}"  # Spinner brand 트랙
  "bg.critical-solid": "{colors.palette.red-700}"
  "bg.critical-solid-pressed": "{colors.palette.red-800}"
  "bg.critical-weak": "{colors.palette.red-100}"
  "bg.critical-weak-pressed": "{colors.palette.red-200}"
  "bg.disabled": "{colors.palette.gray-300}"
  "bg.informative-solid": "{colors.palette.blue-700}"
  "bg.informative-solid-pressed": "{colors.palette.blue-800}"
  "bg.informative-weak": "{colors.palette.blue-100}"
  "bg.informative-weak-pressed": "{colors.palette.blue-200}"
  "bg.layer-basement": "{colors.palette.gray-200}"
  "bg.layer-default": "{colors.palette.gray-00}"
  "bg.layer-default-pressed": "{colors.palette.gray-100}"
  "bg.layer-floating": "{colors.palette.gray-00}"
  "bg.layer-floating-pressed": "{colors.palette.gray-100}"
  "bg.neutral-inverted": "{colors.palette.gray-900}"
  "bg.neutral-inverted-pressed": "{colors.palette.gray-800}"
  "bg.neutral-muted": "{colors.palette.gray-100}"
  "bg.neutral-solid": "{colors.palette.gray-900}"
  "bg.neutral-solid-pressed": "{colors.palette.gray-800}"
  "bg.neutral-subtle": "{colors.palette.gray-00}"
  "bg.neutral-weak": "{colors.palette.gray-200}"
  "bg.neutral-weak-alpha": "{colors.palette.static-black-alpha-200}"
  "bg.neutral-weak-alpha-pressed": "{colors.palette.static-black-alpha-300}"
  "bg.neutral-weak-pressed": "{colors.palette.gray-300}"
  "bg.overlay": "{colors.palette.static-black-alpha-700}"
  "bg.overlay-muted": "{colors.palette.static-black-alpha-500}"
  "bg.positive-solid": "{colors.palette.green-700}"
  "bg.positive-solid-pressed": "{colors.palette.green-800}"
  "bg.positive-weak": "{colors.palette.green-100}"
  "bg.positive-weak-pressed": "{colors.palette.green-200}"
  "bg.static-white-track": "{colors.palette.static-white-alpha-300}"  # Spinner staticWhite 트랙
  "bg.transparent-pressed": "{colors.palette.static-black-alpha-100}"
  "bg.transparent-selected": "{colors.palette.static-black-alpha-200}"
  "bg.transparent-selected-pressed": "{colors.palette.static-black-alpha-300}"
  "bg.warning-solid": "{colors.palette.yellow-300}"
  "bg.warning-solid-pressed": "{colors.palette.yellow-400}"
  "bg.warning-weak": "{colors.palette.yellow-100}"
  "bg.warning-weak-pressed": "{colors.palette.yellow-200}"
  "bg.transparent": "#00000000"
  # 글자·아이콘 fg.*
  "fg.brand": "{colors.palette.brand-600}"
  "fg.brand-contrast": "{colors.palette.brand-700}"
  "fg.critical": "{colors.palette.red-700}"
  "fg.critical-contrast": "{colors.palette.red-900}"
  "fg.disabled": "{colors.palette.gray-600}"  # 흰 배경 Lc 41.2, 비활성 배경(gray-300) Lc 31.6
  "fg.informative": "{colors.palette.blue-700}"
  "fg.informative-contrast": "{colors.palette.blue-900}"
  "fg.neutral": "{colors.palette.gray-1000}"
  "fg.neutral-inverted": "{colors.palette.gray-00}"
  "fg.neutral-muted": "{colors.palette.gray-800}"
  "fg.neutral-subtle": "{colors.palette.gray-700}"
  "fg.neutral-progress": "{colors.palette.gray-500}"  # Spinner neutral 진행 색
  "fg.on-brand-solid": "{colors.palette.static-white}"
  "fg.on-critical-solid": "{colors.palette.static-white}"
  "fg.on-informative-solid": "{colors.palette.static-white}"
  "fg.on-neutral-solid": "{colors.palette.gray-00}"
  "fg.on-positive-solid": "{colors.palette.static-white}"
  "fg.on-warning-solid": "{colors.palette.static-black-alpha-900}"
  "fg.placeholder": "{colors.palette.gray-600}"
  "fg.static-white": "{colors.palette.static-white}"  # 색 배경 · 이미지 위 표시(Spinner staticWhite 진행 색)
  "fg.positive": "{colors.palette.green-700}"
  "fg.positive-contrast": "{colors.palette.green-900}"
  "fg.warning": "{colors.palette.yellow-700}"
  "fg.warning-contrast": "{colors.palette.yellow-900}"
  # 테두리 stroke.*
  "stroke.brand-solid": "{colors.palette.brand-700}"
  "stroke.brand-weak": "{colors.palette.brand-300}"
  "stroke.critical-solid": "{colors.palette.red-700}"
  "stroke.critical-weak": "{colors.palette.red-300}"
  "stroke.focus-ring": "{colors.palette.blue-600}"
  "stroke.informative-solid": "{colors.palette.blue-700}"
  "stroke.informative-weak": "{colors.palette.blue-300}"
  "stroke.neutral-contrast": "{colors.palette.gray-1000}"
  "stroke.neutral-muted": "{colors.palette.static-black-alpha-300}"
  "stroke.neutral-solid": "{colors.palette.gray-800}"
  "stroke.neutral-subtle": "{colors.palette.static-black-alpha-200}"
  "stroke.neutral-weak": "{colors.palette.gray-400}"
  "stroke.positive-solid": "{colors.palette.green-700}"
  "stroke.positive-weak": "{colors.palette.green-300}"
  "stroke.warning-solid": "{colors.palette.yellow-700}"
  "stroke.warning-weak": "{colors.palette.yellow-300}"

  # 상태 · 버튼 보조 색
  "fg.disabled-subtle": "{colors.palette.gray-500}"
  "stroke.unselected": "{colors.palette.gray-500}"
  "fg.unselected": "{colors.palette.gray-500}"
  "bg.static-white-weak": "{colors.palette.static-white-alpha-300}"
  "bg.static-white-weak-pressed": "{colors.palette.static-white-alpha-400}"
  "bg.button-weak": "{colors.palette.gray-300}"
  # Badge weak 배경: 톤마다 weak보다 한 단계 진한 면(200, neutral 300)
  "bg.neutral-tint": "{colors.palette.gray-300}"
  "bg.brand-tint": "{colors.palette.brand-200}"
  "bg.informative-tint": "{colors.palette.blue-200}"
  "bg.positive-tint": "{colors.palette.green-200}"
  "bg.warning-tint": "{colors.palette.yellow-200}"
  "bg.critical-tint": "{colors.palette.red-200}"
  "bg.unselected": "{colors.palette.gray-400}"  # 미선택 표시 면(Carousel 점)
  "bg.unselected-strong": "{colors.palette.gray-500}"  # 꺼진 채 누를 수 있는 면(Switch 꺼짐 트랙). 비활성보다 진하게
  "bg.disabled-strong": "{colors.palette.gray-400}"  # 비활성 안의 한 단계 진한 면(Radio 점 · Switch 꺼짐 트랙)
  "bg.brand-disabled": "{colors.palette.brand-300}"  # 켜진 채 비활성인 브랜드 면(Switch 켜짐 트랙)
  "bg.button-weak-pressed": "{colors.palette.gray-400}"

# 테마 프리셋. brand.primary와 radius.base만 정한다
theme:
  default:
    brand.primary: "{colors.palette.orange-600}"
    radius.base: 16px

typography:
  # 기본 글꼴 Pretendard. 크기·줄 높이는 당근 SEED 스케일(t9·t7·t6·t5·t4·t3·t2) 값을 참고
  # 라벨 굵기: 버튼·탭 라벨 bold 700, 배지 라벨 semibold 600. Button xl 라벨은 18px, Button lg · Tabs md 라벨은 16px
  title-lg: { fontFamily: Pretendard, fontSize: 24px, fontWeight: 700, lineHeight: 32px }
  title-md: { fontFamily: Pretendard, fontSize: 20px, fontWeight: 700, lineHeight: 27px }
  title-sm: { fontFamily: Pretendard, fontSize: 18px, fontWeight: 700, lineHeight: 24px }
  body-lg: { fontFamily: Pretendard, fontSize: 16px, fontWeight: 400, lineHeight: 22px }
  body-md: { fontFamily: Pretendard, fontSize: 14px, fontWeight: 400, lineHeight: 19px }
  body-sm: { fontFamily: Pretendard, fontSize: 13px, fontWeight: 400, lineHeight: 18px }
  emphasis-lg: { fontFamily: Pretendard, fontSize: 16px, fontWeight: 500, lineHeight: 22px }   # List item 제목 · Accordion 제목
  emphasis-md: { fontFamily: Pretendard, fontSize: 14px, fontWeight: 500, lineHeight: 19px }   # Banner 내용 · Toast 본문
  strong-md: { fontFamily: Pretendard, fontSize: 14px, fontWeight: 600, lineHeight: 19px }   # 카드형 Select 주인 줄 · 시트 목록 제목 · 늘 보이는 말풍선 · 안내 글자 강조
  article-md: { fontFamily: Pretendard, fontSize: 14px, fontWeight: 400, lineHeight: 24px }   # 약관 · 처리방침처럼 긴 글의 본문
  caption: { fontFamily: Pretendard, fontSize: 12px, fontWeight: 700, lineHeight: 16px }
  label-lg: { fontFamily: Pretendard, fontSize: 18px, fontWeight: 700, lineHeight: 24px }
  label-base: { fontFamily: Pretendard, fontSize: 16px, fontWeight: 700, lineHeight: 22px }
  label-md: { fontFamily: Pretendard, fontSize: 14px, fontWeight: 700, lineHeight: 19px }
  label-sm: { fontFamily: Pretendard, fontSize: 12px, fontWeight: 500, lineHeight: 16px }

rounded:
  # 컴포넌트마다 SEED 라운드 값을 쓴다
  # 테마는 radius.base 하나만 정하고 나머지는 /sync가 비율로 계산한다. 비율 = 0.375 / 0.5 / 0.625 / 0.75 / 1 / 1.25 / 1.5 (기본값 16px일 때 6/8/10/12/16/20/24)
  "radius.base": 16px
  "radius.xs": 6px      # 배지
  "radius.sm": 8px      # Button sm · xs, Skeleton 글자 줄
  "radius.control": 10px  # Button md, SegmentedControl md, Counter
  "radius.md": 12px     # Button lg, 입력창, Toast
  "radius.lg": 16px     # 카드
  "radius.xl": 20px     # Modal
  "radius.2xl": 24px    # Bottom sheet
  "radius.full": 9999px

spacing:
  # SEED 간격 스케일 전체. 이름이 px 값이다
  "space.2": 2px
  "space.4": 4px
  "space.6": 6px
  "space.8": 8px
  "space.10": 10px
  "space.12": 12px
  "space.14": 14px
  "space.16": 16px
  "space.18": 18px
  "space.20": 20px
  "space.24": 24px
  "space.28": 28px
  "space.32": 32px
  "space.36": 36px
  "space.40": 40px
  "space.48": 48px
  "space.52": 52px
  "space.56": 56px
  "space.64": 64px
  # SEED 의미 간격 (global-gutter 16px은 아래 space.screen-margin이 같은 값)
  "space.component-default": 12px
  "space.nav-to-title": 20px
  "space.nav-to-large-title": 40px  # 큰 제목 화면: Top bar 아래 ~ 제목 위
  "space.screen-bottom": 56px
  "space.between-text": 6px
  # 화면 단위 값
  "space.screen-width": 393px   # 기준 화면 폭
  "space.screen-max": 540px     # 넓은 화면에서 콘텐츠 최대 폭(Surface Duo 540까지 꽉 차게)
  "space.screen-margin": 16px   # 화면 좌우 여백 (SEED global-gutter)
  "space.gutter": 16px          # SEED 모바일 gutter 16px
  "space.touch-min": 44px       # 누르는 영역 기본 크기 (docs/UX.md "손가락으로 쓰기 쉽게")
  "space.touch-min-tight": 36px # 44로 넓히면 옆 요소와 겹치는 곳의 누르는 영역
  "space.touch-min-sm": 24px    # 공간이 부족한 곳의 누르는 영역 최소 크기

shadows:
  # 라이트 모드. 쓰는 곳은 본문 "Elevation & Depth"를 따른다
  "shadow.s1": "0 1px 4px rgba(0,0,0,0.08)"
  "shadow.s2": "0 2px 10px rgba(0,0,0,0.10)"
  "shadow.s3": "0 4px 16px rgba(0,0,0,0.12)"
  "shadow.bubble": "0 2px 10px rgba(0,0,0,0.16)"  # 화면에 늘 보이는 흰 말풍선(TooltipBubble floating). s2와 같은 크기, 흰 바탕에서 보이게 조금 더 진하게

motion:
  # 움직임 시간 · 속도 곡선. 쓰는 곳은 본문 "움직임 값" · "나타나고 사라지는 값"
  "duration.d2": 100ms
  "duration.d3": 150ms
  "duration.d4": 200ms
  "duration.d6": 300ms
  "timing-function.enter": "cubic-bezier(0, 0, 0.15, 1)"
  "timing-function.exit": "cubic-bezier(0.35, 0, 1, 1)"
  "timing-function.enter-expressive": "cubic-bezier(0.03, 0.4, 0.1, 1)"

components:
  # 이름·속성은 코드와 피그마가 같게 (예: Button · variant=primary)
  # 상태(pressed·disabled·loading·selected)는 별도 키로 둔다
  # padding은 가로 값이다. 가로·세로가 다르면 paddingX · paddingY를 함께 둔다
  # 크기는 docs/CONVENTIONS.md "코드·피그마"의 줄임말(xs · sm · md · lg · xl). 크기가 둘 이상이면 모든 크기와 상태 토큰 이름에 크기를 붙인다
  # 값은 SEED 컴포넌트 스펙 값. Button 높이는 xl 56 · lg 48 · md 40 · sm 36 · xs 32(토스 TDS 크기 단계 참고). 44보다 낮은 버튼은 누르는 영역만 44로 넓힌다
  # MVP 40개 중 아래에 없는 값은 "Components"의 "MVP 컴포넌트 40개" 표를 따른다
  button-primary-xl:
    backgroundColor: "{colors.bg.brand-solid}"
    textColor: "{colors.fg.on-brand-solid}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.radius.lg}"
    height: 56px
    padding: "{spacing.space.24}"
  button-primary-xl-pressed:
    backgroundColor: "{colors.bg.brand-solid-pressed}"
    textColor: "{colors.fg.on-brand-solid}"
  button-primary-xl-disabled:
    backgroundColor: "{colors.bg.disabled}"
    textColor: "{colors.fg.disabled}"
  button-secondary-xl:
    backgroundColor: "{colors.bg.button-weak}"
    textColor: "{colors.fg.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.radius.lg}"
    height: 56px
    padding: "{spacing.space.24}"
  button-secondary-xl-pressed:
    backgroundColor: "{colors.bg.button-weak-pressed}"
    textColor: "{colors.fg.neutral}"
  button-secondary-xl-disabled:
    backgroundColor: "{colors.bg.disabled}"
    textColor: "{colors.fg.disabled}"
  button-critical-xl:
    backgroundColor: "{colors.bg.critical-solid}"
    textColor: "{colors.fg.on-critical-solid}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.radius.lg}"
    height: 56px
    padding: "{spacing.space.24}"
  button-critical-xl-pressed:
    backgroundColor: "{colors.bg.critical-solid-pressed}"
    textColor: "{colors.fg.on-critical-solid}"
  button-critical-xl-disabled:
    backgroundColor: "{colors.bg.disabled}"
    textColor: "{colors.fg.disabled}"
  button-primary-md:
    backgroundColor: "{colors.bg.brand-solid}"
    textColor: "{colors.fg.on-brand-solid}"
    typography: "{typography.label-md}"
    rounded: "{rounded.radius.control}"
    height: 40px
    padding: "{spacing.space.16}"
  button-primary-md-pressed:
    backgroundColor: "{colors.bg.brand-solid-pressed}"
    textColor: "{colors.fg.on-brand-solid}"
  button-primary-md-disabled:
    backgroundColor: "{colors.bg.disabled}"
    textColor: "{colors.fg.disabled}"
  # 윤곽 버튼은 SEED neutralOutline 값에서 테두리만 한 단계 진하게 쓴다. 테두리는 비활성일 때도 같다
  button-outline-xl:
    backgroundColor: "{colors.bg.transparent}"
    textColor: "{colors.fg.neutral}"
    borderColor: "{colors.stroke.neutral-weak}"
    borderWidth: 1px
    typography: "{typography.label-lg}"
    rounded: "{rounded.radius.lg}"
    height: 56px
    padding: "{spacing.space.24}"
  button-outline-xl-pressed:
    backgroundColor: "{colors.bg.transparent-pressed}"
    textColor: "{colors.fg.neutral}"
  button-outline-xl-disabled:
    backgroundColor: "{colors.bg.transparent}"
    textColor: "{colors.fg.disabled}"
  # 상태 화면처럼 하단 고정 채움 버튼과 함께 쓰는 본문 버튼(docs/PATTERNS.md)
  button-outline-md:
    backgroundColor: "{colors.bg.transparent}"
    textColor: "{colors.fg.neutral}"
    borderColor: "{colors.stroke.neutral-weak}"
    borderWidth: 1px
    typography: "{typography.label-md}"
    rounded: "{rounded.radius.control}"
    height: 40px
    padding: "{spacing.space.16}"
  button-outline-md-pressed:
    backgroundColor: "{colors.bg.transparent-pressed}"
    textColor: "{colors.fg.neutral}"
  button-outline-md-disabled:
    backgroundColor: "{colors.bg.transparent}"
    textColor: "{colors.fg.disabled}"
  input:
    backgroundColor: "{colors.bg.layer-default}"
    textColor: "{colors.fg.neutral}"
    borderColor: "{colors.stroke.neutral-weak}"
    borderWidth: 1px
    typography: "{typography.body-lg}"
    rounded: "{rounded.radius.md}"
    height: 52px
    padding: "{spacing.space.16}"
    placeholderFontWeight: 500
  input-disabled:
    backgroundColor: "{colors.bg.disabled}"
    textColor: "{colors.fg.disabled}"
  card:
    backgroundColor: "{colors.bg.layer-default}"
    textColor: "{colors.fg.neutral}"
    borderColor: "{colors.stroke.neutral-weak}"
    borderWidth: 1px
    rounded: "{rounded.radius.lg}"
    padding: "{spacing.space.16}"
    imageRounded: "{rounded.radius.sm}"
    rowGap: "{spacing.space.12}"
  card-weak:
    backgroundColor: "{colors.bg.neutral-muted}"
    textColor: "{colors.fg.neutral}"
    rounded: "{rounded.radius.md}"
    padding: "{spacing.space.16}"
  badge-brand-sm:
    backgroundColor: "{colors.bg.brand-tint}"
    textColor: "{colors.fg.brand-contrast}"
    typography: "{typography.label-sm}"
    rounded: 5px
    minHeight: 20px
    padding: "{spacing.space.6}"
    paddingX: "{spacing.space.6}"
    paddingY: "{spacing.space.2}"
  badge-brand-md:
    backgroundColor: "{colors.bg.brand-tint}"
    textColor: "{colors.fg.brand-contrast}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.radius.xs}"
    minHeight: 24px
    padding: "{spacing.space.8}"
    paddingX: "{spacing.space.8}"
    paddingY: "{spacing.space.4}"
  toast:
    backgroundColor: "{colors.bg.neutral-solid}"
    textColor: "{colors.fg.on-neutral-solid}"
    typography: "{typography.emphasis-md}"
    rounded: "{rounded.radius.md}"
    minHeight: 44px
    maxWidth: 464px
    paddingLeft: "{spacing.space.16}"
    paddingRight: "{spacing.space.10}"   # 오른쪽 끝 버튼 자리
    paddingY: "{spacing.space.14}"
  # Banner는 SEED Page Banner 값. 전체 폭(full)은 모서리를 두지 않고, 둥근 배너(inset)만 banner-inset 값을 쓴다
  banner-informative:
    backgroundColor: "{colors.bg.informative-weak}"
    textColor: "{colors.fg.informative-contrast}"
    typography: "{typography.emphasis-md}"
    minHeight: 40px
    padding: "{spacing.space.16}"
    paddingX: "{spacing.space.16}"
    paddingY: "{spacing.space.10}"
    gap: "{spacing.space.6}"
  banner-critical:
    backgroundColor: "{colors.bg.critical-weak}"
    textColor: "{colors.fg.critical-contrast}"
    typography: "{typography.emphasis-md}"
    minHeight: 40px
    padding: "{spacing.space.16}"
    paddingX: "{spacing.space.16}"
    paddingY: "{spacing.space.10}"
    gap: "{spacing.space.6}"
  # 둥근 배너의 색은 전체 폭 배너처럼 tone을 따른다
  banner-inset:
    typography: "{typography.body-md}"
    rounded: "{rounded.radius.md}"
    padding: "{spacing.space.16}"
    gap: "{spacing.space.8}"
  bottom-sheet:
    backgroundColor: "{colors.bg.layer-floating}"
    textColor: "{colors.fg.neutral}"
    rounded: "{rounded.radius.2xl}"
    padding: "{spacing.space.20}"
    minHeight: 240px
    iconTop: "{spacing.space.40}"
    iconCircleSize: 64px
    iconSize: 32px
    iconGap: "{spacing.space.16}"
  modal:
    backgroundColor: "{colors.bg.layer-floating}"
    textColor: "{colors.fg.neutral}"
    rounded: "{rounded.radius.xl}"
    maxWidth: 272px
    padding: "{spacing.space.20}"
  list-item:
    backgroundColor: "{colors.bg.transparent}"
    textColor: "{colors.fg.neutral}"
    typography: "{typography.emphasis-lg}"
    padding: "{spacing.space.16}"
    paddingX: "{spacing.space.16}"
    paddingY: "{spacing.space.12}"
    prefixGap: "{spacing.space.10}"
    suffixGap: "{spacing.space.6}"
  # 정보형(variant=info): 항목 이름 - 값 한 줄. 누르는 줄의 화살표는 arrowSize
  list-item-info:
    minHeight: 40px
    gap: "{spacing.space.16}"
    paddingY: "{spacing.space.8}"
    suffixGap: "{spacing.space.2}"
    arrowSize: 16px
  list-item-detail:
    textColor: "{colors.fg.neutral-subtle}"
    typography: "{typography.body-sm}"
  list-item-pressed:
    backgroundColor: "{colors.bg.transparent-pressed}"
    textColor: "{colors.fg.neutral}"
  top-bar:
    backgroundColor: "{colors.bg.layer-default}"
    textColor: "{colors.fg.neutral}"
    typography: "{typography.title-sm}"
    height: 44px
    padding: "{spacing.space.6}"   # 아이콘 버튼(40) 바깥 여백. 아이콘은 화면 끝에서 14
    iconSize: 24px
    iconOpticalSize: 26px
  avatar:
    rounded: "{rounded.radius.full}"
    size: 48px
    smSize: 40px
  spinner-md:
    rounded: "{rounded.radius.full}"
    size: 40px
    thickness: 5px
  spinner-sm:
    rounded: "{rounded.radius.full}"
    size: 24px
    thickness: 3px
  # tone별 색. 기본은 neutral. 버튼 안 Spinner는 tone 없이 버튼 글자색을 쓴다
  spinner-neutral:
    trackColor: "{colors.bg.neutral-weak}"
    rangeColor: "{colors.fg.neutral-progress}"
  spinner-brand:
    trackColor: "{colors.bg.brand-track}"
    rangeColor: "{colors.fg.brand}"
  spinner-static-white:
    trackColor: "{colors.bg.static-white-track}"
    rangeColor: "{colors.fg.static-white}"
  tabs-md:
    textColor: "{colors.fg.neutral}"
    typography: "{typography.label-base}"
    height: 44px
    padding: "{spacing.space.10}"
  tabs-sm:
    textColor: "{colors.fg.neutral}"
    typography: "{typography.label-md}"
    height: 40px
    padding: "{spacing.space.10}"
  tabs-md-unselected:
    textColor: "{colors.fg.neutral-subtle}"
  tabs-md-disabled:
    textColor: "{colors.fg.disabled-subtle}"
  tabs-sm-unselected:
    textColor: "{colors.fg.neutral-subtle}"
  tabs-sm-disabled:
    textColor: "{colors.fg.disabled-subtle}"
  skeleton:
    backgroundColor: "{colors.bg.neutral-weak}"
    rounded: "{rounded.radius.sm}"
  # Checkbox · Radio · Switch: size는 마크(상자) 크기, minHeight는 라벨을 포함한 한 줄 높이, gap은 마크와 라벨 사이
  checkbox-md:
    size: 20px
    rounded: "{rounded.radius.xs}"
    iconSize: 12px
    minHeight: 32px
    gap: "{spacing.space.8}"
  checkbox-lg:
    size: 24px
    rounded: "{rounded.radius.xs}"
    iconSize: 14px
    minHeight: 36px
    gap: "{spacing.space.8}"
  # Ghost는 상자 없이 체크 아이콘만 둔다
  checkbox-ghost-md:
    iconSize: 14px
  checkbox-ghost-lg:
    iconSize: 18px
  radio-md:
    size: 20px
    rounded: "{rounded.radius.full}"
    dotSize: 8px
    minHeight: 32px
    gap: "{spacing.space.8}"
  radio-md-disabled:
    dotSize: 10px
  radio-lg:
    size: 24px
    rounded: "{rounded.radius.full}"
    dotSize: 10px
    minHeight: 36px
    gap: "{spacing.space.8}"
  radio-lg-disabled:
    dotSize: 12px
  # Switch: width·height는 트랙, padding은 트랙 안 여백, minHeight는 누르는 영역을 포함한 한 줄 높이
  switch-sm:
    width: 26px
    height: 16px
    thumbSize: 12px
    padding: 2px
    rounded: "{rounded.radius.full}"
    minHeight: 24px
    gap: "{spacing.space.6}"
  switch-md:
    width: 38px
    height: 24px
    thumbSize: 20px
    padding: 2px
    rounded: "{rounded.radius.full}"
    minHeight: 24px
    gap: "{spacing.space.8}"
  switch-lg:
    width: 52px
    height: 32px
    thumbSize: 26px
    padding: 3px
    rounded: "{rounded.radius.full}"
    minHeight: 32px
    gap: "{spacing.space.10}"

  # ── 위에 없는 MVP 컴포넌트 값. 크기 · 상태가 여럿이면 속성 이름에 붙인다 ──
  button:
    xlRounded: "{rounded.radius.lg}"
    lgRounded: "{rounded.radius.md}"
    lgHeight: 48px
    lgPadding: "{spacing.space.20}"
    smRounded: "{rounded.radius.sm}"
    xsRounded: "{rounded.radius.sm}"
    smHeight: 36px
    xsHeight: 32px
  # 입력칸 지우기 버튼. 누르는 영역은 32로 넓힌다
  input-clear:
    size: 20px
    iconSize: 12px
    backgroundColor: "{colors.bg.neutral-tint}"
    iconColor: "{colors.fg.neutral-subtle}"
  divider:
    thickHeight: "{spacing.space.10}"
    verticalWidth: 2px
    verticalHeight: 12px
    dotSize: 3px
  stepper:
    height: "{spacing.space.4}"
  icon-button:
    smSize: 32px
    mdSize: 40px
    smIconSize: 20px
    mdIconSize: 24px
    ghostDisabledColor: "{colors.fg.disabled-subtle}"
  chip:
    height: 36px
    outlineSelectedColor: "{colors.fg.brand}"  # 켜짐 테두리 · 안쪽 링
    outlineSelectedTextColor: "{colors.fg.brand-contrast}"  # 켜짐 글자(fg.brand는 글자색으로 쓰지 않음)
    outlineSelectedRingWidth: 0.5px
  bottom-navigation:
    height: 56px
    iconSize: 24px
    selectedIconStroke: 2.25
    unselectedIconColor: "{colors.fg.unselected}"
  select:
    plainHeight: 32px
    menuMinWidth: 120px
    menuItemHeight: 40px
    menuIconSize: 16px
  loading:
    delay: 1000ms
    minVisible: 400ms
  carousel:
    duration: 250ms
    swipeThreshold: 0.15
    dragSlop: 4px
    rounded: "{rounded.radius.lg}"
    gap: "{spacing.space.12}"
    dotSize: 6px
    dotActiveWidth: 16px
    dotGap: "{spacing.space.6}"
    dotColor: "{colors.bg.unselected}"
    countInset: "{spacing.space.12}"
  badge:
    fontWeight: 600
    weakFontWeight: 600
    outlineNeutralBorderColor: "{colors.stroke.neutral-weak}"
    weakNeutralBackgroundColor: "{colors.bg.neutral-tint}"
    weakBrandBackgroundColor: "{colors.bg.brand-tint}"
    weakInformativeBackgroundColor: "{colors.bg.informative-tint}"
    weakPositiveBackgroundColor: "{colors.bg.positive-tint}"
    weakWarningBackgroundColor: "{colors.bg.warning-tint}"
    weakCriticalBackgroundColor: "{colors.bg.critical-tint}"
  switch:
    labelFontWeight: 500
    offTrackColor: "{colors.bg.unselected-strong}"
    disabledOffTrackColor: "{colors.bg.disabled-strong}"
    disabledOnTrackColor: "{colors.bg.brand-disabled}"
    disabledThumbColor: "{colors.bg.neutral-muted}"
  textarea:
    autoMinHeight: 95px
    fixedHeight: 70px
  segmented-control:
    mdItemHeight: 36px
    smItemHeight: 28px
    mdPadding: "{spacing.space.4}"
    smPadding: "{spacing.space.2}"
  calendar:
    daySize: 44px
    disabledTextColor: "{colors.fg.disabled}"
  radio:
    disabledDotColor: "{colors.bg.disabled-strong}"
  tabs:
    mdUnselectedFontWeight: 600
    smUnselectedFontWeight: 600
    mdIndicatorWidth: 2px
    smIndicatorWidth: 3px
  field:
    iconSize: 20px
    iconColor: "{colors.fg.neutral-subtle}"
    labelFontWeight: 600
    errorFontWeight: 500  # 오류 문구(body-sm · fg.critical): 16px 미만 연한 글자는 500 이상
  chevron:
    size: 20px
  text-button:
    neutralColor: "{colors.fg.neutral-subtle}"
    neutralFontWeight: 600
  checkbox:
    ghostGap: "{spacing.space.4}"
    ghostMdBoxSize: "{components.checkbox-md.size}"
  counter:
    height: 40px
    padding: "{spacing.space.4}"
    buttonWidth: 36px
    valueMinWidth: 48px
    iconSize: 16px
  result:
    screenLift: 160px
    iconCircleSize: 56px
    iconSize: 28px
    iconGap: "{spacing.space.20}"
    textGap: "{spacing.space.8}"
    actionGap: "{spacing.space.24}"
  number-keypad:
    keyHeight: 56px
    iconSize: 24px
    deleteIconColor: "{colors.fg.unselected}"
  progress-bar:
    smHeight: 4px
    mdHeight: 8px
  # 안내 글자의 빨강은 흰 배경 · 회색 카드 모두 Lc 60을 넘는 red-800이다. 쓰임새 이름을 새로 만들지 않고 이 컴포넌트에서만 쓴다
  bullet-info:
    dotSize: 3px
    criticalColor: "{colors.palette.red-800}"
  tooltip:
    maxWidth: 240px
    paddingY: "{spacing.space.8}"
    paddingX: "{spacing.space.12}"
    rounded: "{rounded.radius.sm}"
    arrowWidth: 12px
    arrowHeight: 6px
  notification-badge:
    dotSize: 7px
    countHeight: 18px
    countPaddingX: 5px
---

> 상태: 초안 v0.13 · 태스크: 1-2
> 이 문서는 **보이는 값**(색 · 글자 · 간격 · 모서리 · 그림자 · 움직임 · 컴포넌트 모양)을 정하는 원본이다
> 다루는 범위: 기본 테마의 토큰과 MVP 컴포넌트 값. 다크모드와 PC↔MO 변환은 나중에 추가한다
> 동작은 `docs/UX.md`, 문구는 `docs/WRITING.md`, 화면 유형별 구성은 `docs/PATTERNS.md`를 따른다

## Overview
<!-- 읽는 때: 시스템 -->

앱 화면(모바일)과 라이트 모드가 기준이다. 이 파일이 바뀌면 코드 테마와 피그마 Variables가 `/sync`로 따라온다.

한 라이브러리를 그대로 쓰지 않고, 필요한 것만 가져와 우리 것으로 만든다

| 영역 | 따를 기준 | 이 파일의 장 |
| --- | --- | --- |
| 부품 뼈대(구성 · 구조) | shadcn/ui. 없는 앱 부품(Top bar, Bottom sheet)은 당근 · 토스. 하단 고정 버튼은 Button 배치(`docs/PATTERNS.md`)이고, 값은 Layout의 하단 고정 영역을 따른다. | Components, Layout |
| 색 · 글자 토큰 | 당근 SEED + 토스 TDS | Colors, Typography |
| 색 단계 용도 · 모서리 · 그림자 쓰는 원칙 | Vercel Geist | Colors, Elevation & Depth, Shapes |
| 간격 · 그림자 · 모서리 값 | 당근 SEED | `spacing`, Elevation & Depth, Shapes |
| 움직임 · 눌림 | 당근 SEED | Components |
| 문구 · 말투 | 토스(규칙만 참고) | 여기서 다루지 않음 → `docs/WRITING.md` |
| 사용성 · 접근성 · 상태 규칙 | 팀 결정 | 여기서 다루지 않음 → `docs/UX.md`(값만 이 파일이 정한다) |

- 기본 글꼴은 Pretendard, 아이콘은 Lucide다
- 아이콘 채움 규칙: Lucide는 채움(solid) 아이콘이 없어 직접 그린다. 그린 것은 `src/components/icons/fill/`에 모으고, 있으면 다시 그리지 않는다. 채움을 언제 쓸지는 화면 컨셉에 따라 정한다.
  - 비어 있는 면만 채운다. 선 굵기(2)는 바꾸지 않는다.
  - 원래 없던 요소는 넣지 않는다(저금통 동전 구멍 · 지갑 단추 · 지붕 점 같은 것)
  - 채운 면과 채운 면 사이의 선은 같은 굵기(2)의 틈으로 남긴다(카드 띠 · 체크 · 영수증 글자 · 선물 리본 · 좋아요 소매)
  - 채우지 않는 면과 맞닿은 선은 그대로 둔다(은행 기둥 · 자물쇠 고리 · 알림 추)
  - 집은 예외로 문을 빈 공간으로 뚫고, 문 아래 선은 지우고, 문 위 모서리는 둥글게 한다
  - 작은 구멍은 채운 뒤에도 보이게 원본보다 조금 키운다(설정 가운데 구멍 반지름 2 → 2.5)
  - 채우면 뭉개지는 작은 디테일은 뺀다(문서의 접힌 모서리). 뺀 모양은 선 아이콘에도 똑같이 쓴다.
  - 점선처럼 끊긴 틈은 눈으로 같은 길이로 보이게 맞춘다. 바깥으로 열린 틈은 짧아 보여 조금 길게 한다(쿠폰 점선).
  - 채울 면이 없는 아이콘(화살표 · 돋보기)은 선 아이콘을 그대로 쓴다. 예외: 고르기 표시용 채운 삼각형(`caret-down`)은 모음에 있는 것을 쓴다.
- 고르기 표시: 누르면 드롭다운 · 시트가 열리는 글자 옆에는 선 화살표(`ChevronDown`)를 둔다. 좌우에 이동 화살표가 함께 있으면(예: 달 바꾸기 "12월") 채운 삼각형(`src/components/icons/caret-down.tsx`)을 둔다. 선 화살표 세 개가 나란하면 무엇이 이동이고 무엇이 고르기인지 헷갈린다.
- 이 파일에 없는 토큰 · 스타일 · 컴포넌트는 만들지 않는다. 필요하면 사람에게 먼저 묻는다.
- 기본 테마는 `theme.default`다(`brand.primary` = 주황 600, `radius.base` 16px)
- 테마 프리셋(`theme.<name>`)은 `brand.primary`와 `radius.base` 두 값만 정한다. 나머지는 자동 계산하고 기본 토큰은 바뀌지 않는다.

## Colors

토큰은 3층으로 읽는다. **기본 색표(`palette.*`) → 쓰임새 이름(`bg.*` · `fg.*` · `stroke.*`) → 컴포넌트**. 화면과 컴포넌트에는 쓰임새 이름만 쓴다.

- 역할 6개: Brand, Neutral, Positive, Warning, Critical, Informative
- 단계 용도: 밝은 단계는 배경, 중간 단계는 테두리, 진한 단계는 글자 <!-- 읽는 때: 시스템 -->
- 변형: `-solid`(채움), `-weak`(연한 배경), `-pressed`(눌림). 눌림은 표면 색만 바꾸고 글자 · 아이콘 색은 그대로다.
- 브랜드 색 단계(`palette.brand-100` ~ `palette.brand-900`)는 `brand.primary`에서 자동 생성한다. 600은 대표 컬러 그대로이고, 나머지 단계는 주황 단계의 명도 흐름을 따라 계산한다. 대표 컬러만 바꿔도 `bg.brand-solid` 등이 함께 바뀐다. <!-- 읽는 때: 시스템 -->
- 테마 프리셋을 추가할 때는 600(`bg.brand-solid`) 위 흰 버튼 글자가 Lc 60 이상인 대표 컬러만 넣는다. 밝은 색(노랑 · 하늘 등)이 필요하면 프리셋을 넣기 전에 팀이 따로 정한다. <!-- 읽는 때: 시스템 -->
- 눌림 색 연결은 brand-solid 600 → pressed 700이다 <!-- 읽는 때: 시스템 -->

**색 대비 기준값** (APCA 방식. 흰 배경 위 Lc는 절댓값)

| 대상 | 기준 |
| --- | --- |
| 가독성 텍스트(본문) | Lc 75 이상, Lc 90 이상 권장 |
| 다른 텍스트 | Lc 60 이상. 글자 크기가 16px 미만이면 굵기 500 이상 |
| placeholder · disabled 글자 | Lc 30 이상 |
| 색만으로 의미 전달 금지 | 글자나 아이콘을 함께 쓴다 |

APCA는 W3C 공식 표준이 아니므로 법 · 인증 근거로는 쓰지 않는다

- 값은 전부 SEED 색표라서 SEED 자신의 기준에 못 미치는 곳도 똑같이 남아 있다. 아래 점수가 그렇다. <!-- 읽는 때: 시스템 -->
- 주황 600(`bg.brand-solid`) 위 흰 버튼 라벨(`lg` 18px · `md` 14px, 굵게)은 Lc 60.1로 "다른 텍스트" 기준 60을 겨우 넘는다. 주황 700 위는 Lc 71.5다. <!-- 읽는 때: 시스템 -->
- 흰 배경 위 글자색 점수: `fg.neutral` 104.0, `fg.neutral-muted` 82.7(본문 75 통과), `fg.neutral-subtle` 61.8, `fg.warning` 68.1, `fg.positive` 66.4, `fg.informative` 66.2, `fg.critical` 63.3, `fg.brand`(주황 600) 54.8 <!-- 읽는 때: 시스템 -->
- `fg.brand`는 기준 60에도 못 미친다. 글자에 브랜드 색을 쓰려면 `fg.brand-contrast`(주황 700, 흰 배경 Lc 66.0)를 쓴다. 66.0은 기준 60은 넘지만 본문 기준 75에는 못 미쳐서 본문 글자색으로는 쓰지 않는다. <!-- 읽는 때: 시스템 -->
- 연한 배경(`bg.*-weak`) 위 `fg.*` 700단계 글자는 Lc 56~63(브랜드 48.5)이라 쓰기 어렵다. `fg.*-contrast`는 critical 81.6, informative 84.5, positive 85.2, warning 89.1로 본문 기준 75를 넘는다. 브랜드는 주황 700이 Lc 59.7로 60에 조금 못 미친다. 그래서 Banner · Badge 글자는 `-contrast`를 쓴다(Badge weak의 굵기 예외는 Components의 Badge 규칙을 따른다). <!-- 읽는 때: 시스템 -->
- 꺼진 스위치 트랙(`bg.unselected-strong`, gray-500)은 비활성(gray-400)과 구분되게 한 단계 진하다. 흰 배경과 3:1은 되지 않으므로, 켜짐과 꺼짐은 색뿐 아니라 손잡이 위치 · 크기로도 구분한다. <!-- 읽는 때: 시스템 -->
- `fg.disabled`는 gray-600이다. 흰 배경 위 Lc 41.2, 비활성 배경(`bg.disabled`, gray-300) 위 Lc 31.6으로 기준 30을 넘는다. `fg.placeholder`(gray-600)와 같은 색이다. <!-- 읽는 때: 시스템 -->
- `[결정 필요]` 글자가 아닌 요소(입력칸 테두리 · 체크박스 · 라디오 · 스위치의 테두리 · 의미 있는 아이콘 · 포커스 표시)의 대비 기준값. 임시 값이 없으므로 이런 요소에 기존 토큰 외의 색을 정해야 하면 사람에게 묻는다. <!-- 읽는 때: 시스템 -->

## Typography

- 글꼴은 Pretendard 하나만 쓴다. 앱 화면 전체에 웹폰트로 넣는다.
- 위계: 화면 제목 `title-lg`, 섹션 제목 `title-md` · `title-sm`, 본문 `body-lg` · `body-md`, 목록 보조 글자 `body-sm`, 목록 · Accordion 제목 `emphasis-lg`, 회색 카드(유의사항) 제목 `label-base` · 점 목록 `body-md`, 약관 · 처리방침처럼 긴 글의 본문 `article-md`, 작은 글자를 또렷하게 `strong-md`, Banner 내용 · Toast 본문 `emphasis-md`, 보조 `caption`, 버튼 · 탭 · 라벨 `label-*`
- 제목과 본문의 계층을 분명히 나눈다. 본문에서 쓰는 글자 크기는 4단계 이내다. Top bar와 하단 고정 버튼은 세지 않는다.
- 기기 글자 크기 설정을 따르는 규칙은 `docs/UX.md` "글자 크기와 콘텐츠 길이"와 "개인 설정 존중"을 따른다
- 라벨 굵기: `label-lg` · `label-base` · `label-md`는 700(bold)이다. Button `xl` 라벨은 18px(`label-lg`), Button `lg` · Tabs `md` 라벨은 16px(`label-base`)다. Badge 라벨 굵기는 "컴포넌트별 사용 규칙"의 Badge를 따른다. <!-- 읽는 때: 시스템 -->
- `strong-md`(14px 600)는 카드형 Select 주인 줄 · 시트 목록 제목 · 늘 보이는 말풍선에 쓴다. `label-md`에 굵기를 겹쳐 쓰지 않는다. <!-- 읽는 때: 부품=Select, TooltipBubble -->
- `article-md`(14px 400, 줄 높이 24px)는 약관 · 처리방침처럼 긴 글의 본문에만 쓴다. 항목(조) 사이는 `space.32` 32px다. <!-- 읽는 때: 화면=고정 내용; 상황=약관 -->
- 안내 문구는 회색(`fg.neutral-subtle`)으로 쓴다. 예외: 블릿 인포(BulletInfo)의 글자는 배경과 상관없이 `fg.neutral-muted`다.
- 강조는 글자를 키우지 않고 굵기와 색으로 한다. 안내 글자 안의 강조는 굵기 600에 검정(`fg.neutral`)이 기본이고, 돈을 잃는 것처럼 매우 위험한 일에만 빨강을 쓴다. 값은 Components의 BulletInfo를 따른다. 늘 보이는 말풍선과 정보 줄의 강조할 값은 대표 색(`fg.brand-contrast`)으로 쓴다.
- 16px 미만 글자에 Lc 75 미만 글자색(`fg.neutral-subtle` · `fg.critical` 등)을 쓰면 굵기 500 이상으로 쓴다. 예외: List item 보조 글자(13px 400 `fg.neutral-subtle`)는 SEED List item을 그대로 따른다.
- `body-sm`(13px 400)은 List item 보조 글자, 입력칸 도움말 · 글자 수(`fg.neutral-muted`), Switch `sm` 라벨에만 쓴다. 입력칸 오류 문구는 `body-sm` + `fg.critical` + 굵기 500이다. 그 밖의 16px 미만 보조 글자는 `caption`을 쓴다.

## Layout

- **기준 화면 폭** `space.screen-width`: 393px. 좁은 화면 · 큰 글자에서의 동작은 `docs/UX.md` "글자 크기와 콘텐츠 길이"를 따른다.
- **화면 여백** `space.screen-margin`: 16px. **간격** `space.gutter`: 16px.
- **최대 폭** `space.screen-max`: 540px. 폭 540(Surface Duo)까지는 화면을 꽉 채우고, 더 넓은 화면에서는 콘텐츠를 늘리지 않고 가운데에 둔다.
- **누르는 영역** `space.touch-min`: 44px. 44px로 넓히면 옆 요소의 누르는 영역과 겹치는 곳만 `space.touch-min-tight` 36px까지 줄인다. 체크박스 · 라디오 줄, 약관 줄의 화살표, 입력칸 지우기 버튼처럼 컴포넌트 값이 32px로 정해진 것은 그 값을 쓴다. 문장 속 링크처럼 더 작은 자리의 최소값은 `space.touch-min-sm` 24px다. 이 기준을 맞추려고 보이는 크기나 간격을 키우지 않는다. 언제 줄여도 되는지는 `docs/UX.md` "손가락으로 쓰기 쉽게"를 따른다.
- 안전 영역 배치는 `docs/UX.md` "가려지면 안 되는 것"을 따른다
- 간격은 `spacing`의 `space.*`만 쓴다
- 새로 정하는 크기 · 간격은 8의 배수를 기본으로 한다. 맞지 않으면 4의 배수, 그래도 맞지 않으면 짝수를 쓴다. 처음부터 작은 단위로 정하지 않고, 세밀한 조정 요청을 받을 때 한 단계씩 내려간다. 홀수는 사용자가 그 값을 요청할 때만 쓴다. 이미 정한 토큰 · 컴포넌트 값은 그대로 쓴다. <!-- 읽는 때: 시스템 -->
- 선택지(Radio · Checkbox 줄) 사이는 `space.8` 8px, 입력칸(라벨 포함 Text field · Select) 사이는 `space.24` 24px <!-- 읽는 때: 화면=입력; 부품=Radio, Checkbox, Input, Select -->
- 본문의 성격이 다른 영역(보여 주는 영역 · 입력 영역) 사이는 `space.32` 32px다. 무엇을 나눌지는 `docs/PATTERNS.md` "모든 화면에 공통"을 따른다.
- 본문 큰 제목은 Top bar 아래 `space.nav-to-large-title` 40px, 제목 아래 내용과 `space.32` 32px다. 큰 제목이 아닌 화면은 Top bar 아래 첫 제목 · 내용까지 `space.nav-to-title` 20px다. 영역 제목은 아래 내용과 `space.component-default` 12px다.
- 간격은 정보 사이의 관계로 고른다: 붙은 것 `space.4` · 한 묶음 안 `space.8` · 행 · 반복 `space.12` · 카드 · 영역 안 기본 여백 `space.16` · 묶음 사이 `space.24` · 구역 사이 `space.32`. 이 장과 컴포넌트 값에 없는 자리는 이 단계에서 고른다.
- 컴포넌트 높이: Button `xl` · CTA 56px, `lg` 48px, `md` 40px, `sm` 36px, `xs` 32px, 입력창 52px. 44px보다 낮은 버튼은 누르는 영역만 44px로 넓힌다. 버튼 자리를 누르는 영역만큼 따로 잡지 않는다. <!-- 읽는 때: 시스템 -->

**형태별 간격**

컴포넌트 안 간격은 "컴포넌트 값"과 YAML `components`가 기준이다. 이 표는 화면에서 요소와 요소 사이에 두는 간격이다.

| 형태 | 간격 |
| --- | --- |
| 문단과 문단 사이 | `space.8` 8px |
| 얇은 구분선(Divider line) 위아래 | `space.16` 16px. 카드 안에서도 같다. 높이가 있는 목록 줄 옆에서는 글자가 아니라 줄 끝에서 잰다 <!-- 읽는 때: 부품=Divider --> |
| 얇은 구분선 좌우 | 본문 여백 `space.screen-margin` 16px만큼 띄운다. 예외: 스크롤할 때 위에 고정되는 영역의 아래 선은 화면 끝까지 가도 된다 <!-- 읽는 때: 부품=Divider --> |
| 두꺼운 구분선(Divider thick) | 위아래 `space.32` 32px, 좌우는 화면 끝까지 <!-- 읽는 때: 부품=Divider --> |
| 같은 모양 카드가 세로로 반복될 때 | `space.12` 12px <!-- 읽는 때: 부품=Card --> |
| 좌우로 나란한 카드 사이 | `space.12` 12px <!-- 읽는 때: 부품=Card --> |
| 본문 안 버튼 위 | `space.32` 32px |
| 글자 옆 작은 요소(작은 아이콘 등) | `space.4` 4px |
| 제목 글자 바로 옆 배지 | `space.6` 6px <!-- 읽는 때: 부품=Badge --> |
| 목록 글자 ~ 오른쪽 배지 | 최소 `space.12` 12px <!-- 읽는 때: 부품=Badge --> |
| 늘 보이는 말풍선 ~ 가리키는 값 | `space.12` 12px(꼬리 포함) <!-- 읽는 때: 부품=TooltipBubble --> |
| 늘 보이는 말풍선 ~ 아래 내용 | `space.24` 24px <!-- 읽는 때: 부품=TooltipBubble --> |
| 시트 마지막 내용 ~ 시트 버튼 | `space.32` 32px <!-- 읽는 때: 부품=Bottom sheet --> |
| 카드 안 정보 줄(List item `info`) 사이 | `space.12` 12px <!-- 읽는 때: 부품=Card, List item --> |
| 카드 ~ 카드 값의 조건을 알리는 블릿 인포 | `space.12` 12px. 카드 밖 바로 아래에 둔다 <!-- 읽는 때: 부품=BulletInfo --> |
| 유의사항 점 목록(블릿 인포)의 줄 사이 | `space.8` 8px <!-- 읽는 때: 부품=BulletInfo --> |
| 긴 글(약관 등)의 항목 사이 | `space.32` 32px <!-- 읽는 때: 화면=고정 내용; 상황=약관 --> |
| 탭 줄 ~ 첫 내용 | `space.16` 16px <!-- 읽는 때: 부품=Tabs --> |

**하단 고정 영역**

하단 고정 버튼(`Button` `xl`)을 놓는 화면 아래 영역이다. 무엇을 둘지는 `docs/PATTERNS.md`를 따르고, 여기서는 값만 정한다. 여백 · 배경은 화면마다 바꾸지 않는다.

| 항목 | 값 |
| --- | --- |
| 좌우 여백 | `space.screen-margin` 16px |
| 위 여백 | `space.component-default` 12px |
| 아래 여백 | 맨 아래가 배경 있는 버튼이면 `space.16` 16px, 배경 없는 글자 버튼("다음에 할게요" 등)이면 `space.8` 8px. 둘 다 + 기기 아래 안전 영역. 글자 버튼은 글자 위아래에 빈 공간이 있어 눈에 보이는 여백은 비슷해진다. |
| 버튼 사이 | `space.12` 12px. 위아래로 쌓을 때 버튼 · 글자 버튼 모두 같다. |
| 배경 | `bg.layer-default`. 구분선 · 그림자는 두지 않는다 |
| 위쪽 흐림 | 영역의 위 여백(버튼 위)을 투명 → `bg.layer-default`로 흐리게 하고, 버튼 위 끝부터 배경색을 채운다. 스크롤한 내용이 영역 경계에서 뚝 잘려 보이지 않게 한다. |
| 버튼 2개 너비 | 기본 5:5. 그만두거나 미루는 보조 버튼("닫기" · "취소" · "다음에") + 채움 버튼일 때만 3:7 |

- 버튼 너비는 버튼이 아니라 영역이 정한다. 버튼 1개면 영역 폭을 다 채운다.
- 글자 버튼은 높이 36px 영역을 잡고 그 영역부터 간격을 잰다. 누르는 영역은 간격과 상관없이 44px로 넓힌다.
- Bottom sheet 아래 여백도 같은 규칙이다: 맨 아래가 배경 있는 버튼이면 16px + 안전 영역.
- 본문 맨 아래에 하단 고정 영역 높이만큼 여백을 두어 마지막 내용이 가려지지 않게 한다

## Elevation & Depth
<!-- 읽는 때: 부품=Card, Skeleton -->

구분 방법은 세 가지다: **면 색(`bg.layer-*`), 테두리(`stroke.*`), 그림자**. 그림자는 정말 주목해야 하는 몇 개에만 쓴다. 목록 · 작은 카드 같은 평소 면은 그림자 대신 `stroke.neutral-weak`로 나누고, 한 번에 무겁게 떨어지는 그림자는 피한다.

| 층 | 쓰는 곳 | 구분 방법 | 그림자 |
| --- | --- | --- | --- |
| 0 `layer-basement` | 스크롤 콘텐츠 뒤 바탕 | 면 색 | 없음 |
| 1 `layer-default` | 카드 · 목록 · 입력창 · 상단 바 | 면 색 + 테두리 | 없음 |
| 1 대표 카드 | 화면을 대표하는 큰 카드가 하나만 있을 때(Card `elevated`). 목록 · 작은 카드에는 쓰지 않는다 | 면 색 + 테두리 + 그림자 | `shadow.s1` |
| 2 `layer-floating` | Bottom sheet, 메뉴 | 면 색 + 그림자 | `shadow.s2` |
| 3 | Modal(확인 요청) | 면 색 + 그림자 + 뒤 배경 `bg.overlay` | `shadow.s3` |
| 말풍선 | 늘 보이는 말풍선 TooltipBubble의 `floating` 톤일 때만. 기본 `brandWeak` 톤은 그림자가 없다 | 면 색(`bg.layer-floating`) + 그림자 | `shadow.bubble` |
| 일시 알림 | Toast | 면 색(`bg.neutral-solid`) | 없음 |

- 면 색이 바로 뒤 바탕과 같으면 `stroke.neutral-weak` 1px 테두리로 구분한다. 예: `bg.neutral-weak`(보조 버튼) · `bg.disabled` 면을 `bg.layer-basement` 위에 둘 때(모두 gray-200).
- 배경이 회색(`bg.layer-basement`)인 화면은 Top bar와 상태 바도 같은 회색으로 한다(Top bar `tone=basement`). 화면 전체가 실패면 상단과 본문을 모두 `bg.layer-default`로 한다.
- Skeleton은 테두리로 구분하지 않는다. 회색 바탕(`bg.layer-basement`)에 바로 두지 않고, 불러올 콘텐츠와 같은 면(Card · 목록의 `bg.layer-default`) 안에 둔다. 테두리를 두르면 빈 입력칸 · 빈 카드처럼 보인다.

| 그림자 토큰 (라이트 모드) | 값 |
| --- | --- |
| `shadow.s1` | 0 1px 4px rgba(0,0,0,0.08) |
| `shadow.s2` | 0 2px 10px rgba(0,0,0,0.10) |
| `shadow.s3` | 0 4px 16px rgba(0,0,0,0.12) |
| `shadow.bubble` | 0 2px 10px rgba(0,0,0,0.16) |

## Shapes
<!-- 읽는 때: 시스템 -->

- 라운드는 컴포넌트마다 SEED 값을 쓴다. 단계 값 6 · 8 · 10 · 12 · 16 · 20 · 24px는 SEED 라운드 단계이고, `radius.base`(= `radius.lg`) 16px에서 나머지를 비율로 계산한다. 테마는 이 값만 바꾼다.
- 기본 테마는 SEED 값을 기준으로 한다. 화면 작업에서 라운드가 작게 느껴지면 `radius.base`를 다시 정한다.
- 카드 모서리는 카드 색이 아니라 화면에서 맡은 일로 정한다. 화면의 주인공 카드는 `radius.lg`(16), 유의사항처럼 보조 안내를 담는 카드는 `radius.md`(12)다.
- Button `xl` `radius.lg`(16), Button `lg` · 입력 · Toast `radius.md`(12), Button `md` · SegmentedControl `md` · Counter `radius.control`(10), Button `sm` · `xs` `radius.sm`(8), 배지 `md` · 체크박스 `radius.xs`(6), 배지 `sm` 5, 카드 `radius.lg`(16, 보조 안내 카드는 12), Modal `radius.xl`(20), Bottom sheet `radius.2xl`(24), 동그란 요소 `radius.full`. Banner는 화면 전체 폭이라 모서리를 두지 않고, 좌우를 띄운 `inset`만 `radius.md`(12)다.
- 면이 크고 위로 뜰수록 라운드가 커진다(Vercel Geist 참고): 배지 6 < Button `sm` 8 < Button `md` 10 < Button `lg` · 입력 · Toast 12 < Button `xl` · 카드 16 < Modal 20 < Bottom sheet 24. 같은 컴포넌트에서 크기가 작아지면 라운드도 작게 한다.
- 웹에서는 corner smoothing 보정을 늘 적용한다: 곡선(superellipse) + 라운드 1.45배. 곡선 보정을 지원하는 브라우저에서만 1.45배로 그리고, 완전히 둥근 모서리(`radius.full`)는 보정하지 않는다. 토큰 값은 피그마와 같고 보정은 그릴 때만 한다(`src/app/globals.css`).
- Skeleton은 글자 줄 `radius.sm`(8), 카드 · 썸네일 `radius.lg`(16), 아바타 `radius.full`이다
- 라운드가 있는 상자 안에 라운드가 있는 요소를 넣을 때는 안쪽 라운드 = 바깥 라운드 − 안쪽 여백이다. 두 곡선의 중심이 같아져 모서리 틈이 고르게 보인다.
- 계산값이 토큰에 없으면 바로 아래 단계 토큰을 쓴다. 더 둥근 쪽은 모서리 틈이 눈에 띈다. 여백이 바깥 라운드보다 크면 안쪽은 0이다. 예: 카드 16 − 여백 8 = `radius.sm`(8), 카드 16 − 여백 6 = 10 → `radius.sm`(8).

## Components

shadcn 구성을 뼈대로 하고, 모양은 당근 · 토스를 참고해 우리 기준으로 맞춘다. 이름 · 속성은 코드와 피그마가 같다(`Button` · `variant=primary`).

### 상태와 피드백
<!-- 읽는 때: 시스템 -->

상태 모양과 눌림 · 움직임 값을 정한다. 언제 어떤 상태가 되는지는 `docs/UX.md` "상태"를 따른다.

| 상태 | 모양 |
| --- | --- |
| 기본 | 버튼 `bg.brand-solid` + `fg.on-brand-solid`. 입력 테두리 `stroke.neutral-weak` 1px. |
| 눌림 | 배경을 `-pressed` 토큰으로 바꾸고 2px 줄어든다. 투명 배경은 `bg.transparent-pressed`. |
| 선택 | 체크박스 · 라디오 `bg.brand-solid` + 체크 · 안쪽 점 `fg.on-brand-solid`, 테두리 없음. Ghost 체크박스는 상자 없이 체크만 `fg.brand`. 스위치 트랙 `bg.brand-solid` + 손잡이 `fg.on-brand-solid`, 손잡이 크기 1(꺼짐 0.8). 연한 배경(`bg.brand-weak`)은 선택 표시에 쓰지 않는다. 예외: 로고 카드로 고르는 시트에서 고른 카드는 테두리 `fg.brand` 2px + 배경 `bg.brand-weak`다. |
| 미선택 · 꺼짐 | 체크박스 · 라디오 상자 `bg.layer-default` + 테두리 `stroke.unselected` 1px. Ghost 체크박스와 목록 선택 체크(꺼짐)는 `fg.unselected`. 스위치 트랙 `bg.unselected-strong` + 손잡이 `bg.layer-default`(크기 0.8, 그림자 `shadow.s1`). |
| 비활성 | 버튼 · 체크박스 · 라디오는 `bg.disabled` + `fg.disabled`(테두리 없음). 라디오 안쪽 점은 `bg.disabled-strong`. 윤곽 버튼은 배경 투명 + 테두리 `stroke.neutral-weak`. 스위치는 색으로 구분한다(꺼짐 트랙 `bg.disabled-strong` · 켜짐 트랙 `bg.brand-disabled` · 손잡이 `bg.neutral-muted`). 라벨도 비활성 색. 글자와 함께 있는 요소는 `fg.disabled`, 아이콘 · 탭처럼 혼자 있는 요소는 한 단계 연한 `fg.disabled-subtle`. |
| 로딩 | 1초 안에는 모양을 그대로 두고 추가 입력만 막는다. 1초가 넘으면 버튼 배경이 `-pressed` 토큰으로 고정되고 버튼 이름 자리에 Spinner(`spinner-sm`, 24px)를 보인다. 너비를 유지하고 `aria-busy`를 둔다. 비활성과는 따로 다룬다. |
| 포커스 | 입력은 테두리 `stroke.neutral-contrast` 2px. 버튼 · 체크박스 · 라디오 · 스위치는 `stroke.focus-ring` 2px 선 + 2px 띄움. |
| 오류 | 입력은 `stroke.critical-solid` 2px(포커스 중에도 유지) |

- 비활성은 색 교체 하나로 통일한다. 투명도(`opacity-50` 등)는 쓰지 않는다.
- 눌림 · 선택 · 비활성 · 오류는 모두 같은 토큰 구조를 쓴다. 이 표의 토큰은 모두 YAML `colors`에 있다.
- 입력창은 포커스 2px 테두리 하나만 쓰고 포커스 링을 겹쳐 쓰지 않는다

**눌림 줄어듦**

- 비율이 아니라 **고정 거리**로 정한다. 세로로 2px 줄어들어서 큰 요소와 작은 요소의 느낌이 같다.
- 기준 길이 `basis = max(높이, 너비 ÷ 4, 24)`, 배율 `scale = (basis − 2) ÷ basis`. 56px 버튼은 54px가 된다.
- 2px, 폭 ÷ 4, 최소 24는 모든 화면에 공통인 고정값이라 바꾸지 않는다. 축소는 가운데 기준이고 주변 요소는 움직이지 않는다.
- 시간 `duration.pressed-scale` 150ms, 곡선 `timing-function.pressed-scale`

**움직임 값** (소동작 0.2초 이하, 큰 동작 0.2초 초과)

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `duration.d1` ~ `d6` | 50 / 100 / 150 / 200 / 250 / 300ms | |
| `duration.color-transition` | 150ms (d3) | 눌림 색 변화 |
| `duration.pressed-scale` | 150ms (d3) | 눌림 줄어듦 |
| `timing-function.easing` | cubic-bezier(0.35, 0, 0.35, 1) | 버튼 · 포커스 같은 소동작 |
| `timing-function.enter` | cubic-bezier(0, 0, 0.15, 1) | 시트 · 팝업 나타남 |
| `timing-function.exit` | cubic-bezier(0.35, 0, 1, 1) | 시트 · 팝업 사라짐 |
| `timing-function.enter-expressive` | cubic-bezier(0.03, 0.4, 0.1, 1) | 모달 · 시트 나타남(강조) |
| `timing-function.exit-expressive` | cubic-bezier(0.35, 0, 0.95, 0.55) | 강조해서 사라짐 |
| `timing-function.linear` | cubic-bezier(0, 0, 1, 1) | |
| `timing-function.pressed-scale` | cubic-bezier(0, 0, 0.15, 1) | 눌림 줄어듦 |

- 움직임을 언제 쓰고 끌지는 `docs/UX.md` "모션"을 따른다
- '동작 줄이기'가 켜지면 눌림 배율을 1로 계산한다. 무엇을 끌지는 `docs/UX.md` "사용자를 방해하지 않기"를 따른다.

**나타나고 사라지는 값**

| 컴포넌트 | 나타남 | 사라짐 |
| --- | --- | --- |
| Toast | 투명 0 + 크기 0.8에서 시작, `d3` 150ms, `enter` | `d2` 100ms, `exit`(나타날 때와 같은 크기 0.8 · 투명 0으로) |
| Modal | 뒤 배경 `d2` `enter`. 내용은 크기 1.3에서 시작, `d4` 200ms, `enter-expressive`. | 뒤 배경 · 내용 모두 `d2` 100ms, `exit` |
| Bottom sheet | 뒤 배경 `enter` `d6` 300ms. 내용 `d6` 300ms, `enter-expressive`. | 뒤 배경 · 내용 `d4` 200ms, `exit` |

### 로딩과 알림 시간
<!-- 읽는 때: 상황=기다림; 부품=Toast -->

| 항목 | 값 |
| --- | --- |
| 버튼을 눌러 저장 · 제출 | 버튼 안 Spinner(`spinner-sm`), 1~4초 |
| 화면 · 영역 불러오기 | Spinner, 1~4초 |
| 긴 로딩(목록 · 카드) | Skeleton, 1~10초 |
| 로딩 표시 지연 | 1초. 1초 안에 끝나면 표시하지 않는다 |
| 로딩 최소 유지 시간 | 0.4초 |
| Toast 노출 시간 | 4초. 긴 문장은 더 길게 |

- 걸리는 시간별 로딩 표현(1 · 4 · 10초 · 1분), 시간 초과 10초, 로딩 표현을 겹쳐 쓰지 않는 규칙은 `docs/UX.md` "로딩"을 따른다
- Toast를 한 번에 하나만 보여 주고 손을 대면 멈추는 규칙은 `docs/UX.md` "일시 알림"을 따른다

### 피드백 종류별 컴포넌트
<!-- 읽는 때: 부품=Modal, Bottom sheet, Toast, Banner; 상황=실패, 위험한 행동 -->

`docs/UX.md` "피드백의 종류"는 5종 중 제자리 메시지와 지속 안내만 컴포넌트를 정했고, 나머지 3종은 이 파일을 따르게 했다. 언제 쓰고 어떻게 닫히는지는 `docs/UX.md` "피드백의 종류"와 "일시 알림"을 따르고, 여기서는 컴포넌트와 토큰만 정한다.

| 피드백 | 컴포넌트 | 토큰 |
| --- | --- | --- |
| 일시 알림 | Toast | `toast` |
| 확인 요청 | 내용이 적으면(아이콘 + 제목 + 내용까지) Modal, 카드 · 목록 · 입력이 더 있으면 Bottom sheet | `modal` · `bottom-sheet` |
| 선택 목록 | Bottom sheet(행동 · 옵션 목록, 선택지가 6개 이상이면 입력 버튼으로 연다) | `bottom-sheet` |
| 제자리 메시지 | Input · Textarea · Select의 안내 · 오류 문구 | `fg.critical` 등 |
| 지속 안내 | Banner | `banner-informative` · `banner-critical` · `banner-inset` |

### MVP 컴포넌트 40개
<!-- 읽는 때: 단계=계획 -->

| 컴포넌트 | 토큰 연결 | 비고 |
| --- | --- | --- |
| Button | `button-*` | variant: primary / secondary / critical / outline, 크기 `xl` · `lg` · `md` · `sm` · `xs` |
| Input | `input` · `input-disabled` · `input-clear` | 포커스 · 오류 상태는 "상태와 피드백" 표를 따른다 |
| Card | `card` · `card-weak` | variant: default / weak(회색 카드), level: main(주인공) / sub(보조 안내) |
| Badge | `badge-brand-md` · `badge-brand-sm` | 크기 `md` · `sm`. 다른 톤은 "컴포넌트별 사용 규칙"의 Badge를 따른다 |
| Toast | `toast` | |
| Banner | `banner-informative` · `banner-critical` · `banner-inset` | |
| Bottom sheet | `bottom-sheet` | shadcn에 없다. 당근 · 토스를 따른다. |
| Modal | `modal` | |
| Checkbox, Radio, Switch | `checkbox-*` · `radio-*` · `switch-*` | 선택 상태는 `bg.brand-solid`. 나머지 상태는 "상태와 피드백" 표를 따른다. |
| Select | `input` · `input-disabled` | 입력 버튼은 Input과 같은 크기 · 모양 · 상태를 쓴다. 목록은 Bottom sheet로 연다. variant: box / plain / card(카드형) |
| Textarea | 연결 없음 | 크기는 "컴포넌트별 사용 규칙"을 따른다 |
| Tabs | `tabs-*` | 쓰는 법은 "컴포넌트별 사용 규칙"의 Tabs를 따른다 |
| List item | `list-item` · `list-item-info` · `list-item-detail` · `list-item-pressed` | variant: default(왼쪽 글자가 주인공) / info(항목 이름 - 값 한 줄). 눌림은 `bg.transparent-pressed` |
| Top bar | `top-bar` | shadcn에 없다 |
| Avatar, Spinner, Skeleton | `avatar` · `spinner-*` · `skeleton` | 시간 값은 "로딩과 알림 시간" 표를 따른다 |
| Calendar · DateInput | `calendar` | 날짜 고르기 · 날짜 입력(누르면 Bottom sheet로 Calendar) |
| SegmentedControl | `segmented-control` | 2~4개 중 하나 고르기: 같은 내용의 기준 바꾸기(국내 / 해외 등) · 검색 조건 |
| Stepper | `stepper` | 여러 단계 흐름의 진행 막대(Top bar 바로 아래) |
| BottomNavigation | `bottom-navigation` | 앱 최상위 하단 탭 3~5개 |
| Chip | `chip` | 여러 개 고르는 검색 조건 · 필터(ChipGroup) · 금액 빠른 입력(Chip 단독) |
| Counter | `counter` | 수량 조절(− / +) |
| Carousel | `carousel` | 이미지 슬라이드. 점은 표시만, 넘기기는 밀기 · 끌기 · 화살표 키 |
| IconButton · TextButton | `icon-button` · `text-button` | 아이콘만 있는 버튼· 글자 버튼. 본문 안 이동 화살표(달 바꾸기 등)는 `sm`(아이콘 20)으로 Top bar 아이콘보다 작게 둔다 |
| Divider · Accordion | `divider` | 구분선(line 1px · thick 10 · 세로 줄 · 점) · 펼치고 접는 묶음 |
| Result | `result` | 결과 · 상태 화면 가운데 묶음(완료 · 비어 있음 · 실패) |
| NumberKeypad | `number-keypad` | 화면 숫자 자판(간편 비밀번호 · 금액 입력) |
| ProgressBar | `progress-bar` | 목표 달성률 · 업로드 막대(`sm` 4 · `md` 8) |
| Tooltip | `tooltip` | 눌러서 여는 짧은 설명 말풍선 |
| NotificationBadge | `notification-badge` | 아이콘 위 빨간 점 · 숫자 |
| Agreement | (Checkbox · Divider) | 약관 동의 묶음(전체 동의 + 필수 · 선택) |
| BodyTitle | 연결 없음 | 본문 안 제목. variant: page(화면 큰 제목) / section(영역 제목) |
| BulletInfo | `bullet-info` | 유의사항 · 조건 안내 점 목록 |
| TooltipBubble | `tooltip` | 화면에 늘 보이는 말풍선 |

### 컴포넌트 값
<!-- 읽는 때: 시스템 -->

| 컴포넌트 | 값 |
| --- | --- |
| Button `xl` | 높이 56 · 라운드 16 · 좌우 24 · 라벨 18 bold |
| Button `lg` | 높이 48 · 라운드 12 · 좌우 20 · 라벨 16 bold |
| Button `md` | 높이 40 · 라운드 10 · 좌우 16 · 라벨 14 bold |
| Button `sm` · `xs` | 높이 36 · 32 · 라운드 8 · 라벨 14 bold. `xs`는 Toast처럼 좁은 자리 |
| Button outline | 크기 `xl` · `lg` · `md`. 크기 값은 채움 버튼과 같다. 배경 투명 · 테두리 `stroke.neutral-weak` 1px · 글자 `fg.neutral`. 눌림 `bg.transparent-pressed`. |
| Button `primaryWeak` · `neutral` · `staticWhiteWeak`(임시) | 크기 값은 채움 버튼과 같다. `primaryWeak`: `bg.brand-weak` + `fg.brand-contrast` · `neutral`: `bg.neutral-solid` + `fg.on-neutral-solid` · `staticWhiteWeak`: `bg.static-white-weak` + `fg.static-white`(Toast처럼 어두운 면 위). 눌림은 각 배경의 `-pressed`다. |
| Input | 높이 52 · 라운드 12 · 좌우 16 · 글자 16 · 테두리 1px, 포커스 · 오류 2px. 라벨 굵기 600, placeholder 굵기 500, 오른쪽 아이콘 20. 지우기 버튼은 원 20 `bg.neutral-tint` · X 12 `fg.neutral-subtle` · 선 1.5 · 누르는 영역 32이고, 입력하는 중(포커스 + 글자 있음)에만 보인다 |
| Toast | 라운드 12 · 왼쪽 여백 16 · 오른쪽 여백 10 · 위아래 여백 14 · 최소 높이 44 · 최대 폭 464 · 글자 14 굵기 500(`emphasis-md`) · 버튼 `xs` |
| Banner | 좌우 여백 16 · 위아래 여백 10 · 간격 6 · 최소 높이 40 · 제목 14 bold · 내용 14 medium, 글자 · 아이콘색 `-contrast`, 모서리 없음. `inset`은 화면 좌우와 16 · Top bar와 8 띄움 · 라운드 12 · 여백 16 · 아이콘 20, 글자와 8 · 제목 14 bold ~ 내용 14(`body-md`) 4 |
| Modal | 라운드 20 · 최대 폭 272 · 여백 20 · 제목 20 bold · 내용 16 |
| Bottom sheet | 라운드 24 · 좌우 여백 20 · 최소 높이 240 · 손잡이 아래 ~ 제목 20 · 제목 20 bold(`title-md`) · 내용 ~ 버튼 32 · 버튼 2개는 5:5. 맨 위가 아이콘이면 시트 위 끝 ~ 아이콘 40 · 원 64 `bg.critical-tint` · 아이콘 32 `fg.critical` · 아이콘 ~ 제목 16이고, 제목 · 설명은 가운데 정렬한다. |
| Badge | `md`(기본) 라운드 6 · 여백 8×4 · 최소 높이 24, `sm` 라운드 5 · 여백 6×2 · 최소 높이 20. 글자는 둘 다 12 · 600 |
| List item | 위아래 12 · 좌우 16 · 제목 16(`emphasis-lg`, 500) · 보조 13(`body-sm`, `fg.neutral-subtle`) · 앞 요소 간격 10 · 이동 화살표 20 |
| List item `info` | 줄 높이 40 · 줄 사이 0 · 항목 이름 14(`body-md`, `fg.neutral-muted`) · 값 14(`body-md`, `fg.neutral`) 오른쪽 정렬 · 화살표 16, 글자와 2 · 합계 줄(`emphasis`)은 항목 이름 16 · 600 · 값 18 bold(`title-sm`), 둘 다 `fg.neutral` · 강조할 값(`highlight`)은 14 bold(`label-md`) `fg.brand-contrast`. 카드 안(`CardRows`)에서는 줄 높이와 좌우 여백을 빼고 줄 사이 12로 둔다. 누르는 줄은 카드 안에서도 높이 40을 지킨다. |
| Top bar | 높이 44 · 좌우 여백 6(아이콘 버튼 40의 바깥. 왼쪽 제목은 화면 여백 16) · 제목은 가운데 18(`title-sm`). 뒤로가기 · 닫기가 없는 첫 화면은 왼쪽 24(`title-lg`)이고 줄 아래쪽에 맞춘다(`align=left`) · 아이콘 24, 선 하나짜리(뒤로가기 · 닫기)는 26으로 시각 보정. 스크롤해도 화면 위에 붙어 있다. |
| Avatar | 크기 48 · `sm` 40(목록 줄 앞). 로고 · 사진이 없으면 이름 첫 글자 + 색 5종(brand · informative · positive · warning은 `bg.<톤>-tint` 면 + `fg.<톤>-contrast` 글자, neutral은 `bg.neutral-tint` 면 + `fg.neutral-muted` 글자) 중 이름으로 정한 하나. 빨강(critical)은 오류 배지와 헷갈려 쓰지 않는다. 색은 이름(`name`)으로만 정하고, 이름 없이 글자만 있으면 기본 회색(`bg.neutral-weak`)이다. 같은 이름은 늘 같은 색이다. |
| BodyTitle | 본문 제목. `page` `title-lg` 24(한 화면에 1개) · `section` `title-sm` 18, 설명 `body-md` `fg.neutral-muted`(제목 ~ 설명 `space.6` 6px), 기본 왼쪽 정렬 · 상품 그림이 있는 상세 요약만 가운데(`align=center`), 오른쪽 작은 글자 버튼(`action`) |
| Select 앞 작은 아이콘(`box`) | 높이 52 그대로 · 아이콘 24, 글자와 8 |
| Select 로고 카드 시트(`sheetLayout=grid`) | 3열 · 카드 사이 12 · 라운드 12 · 안 여백 4 × 16 · 로고 40, 이름과 8 · 이름 `label-sm` · 테두리 `stroke.neutral-weak` 1px |
| Select 카드형 | 앞 아이콘 + 글자 2줄(주인 줄 `strong-md`, 보조 줄 `body-sm` `fg.neutral-subtle`) + 오른쪽 화살표 · 라운드 16(`radius.lg`) · 테두리 · 포커스 · 오류는 Input과 같다. 시트 목록 사이는 4다. |
| 늘 보이는 말풍선 TooltipBubble | 기본 톤 `brandWeak`: 면 `bg.brand-weak` · 그림자 없음 · 라운드 8(`radius.sm`) · 안 여백 12 × 8 · 글자 `strong-md` `fg.brand-contrast` 한 문장 · 폭은 글자만큼 · 꼬리로 가리킨다. `floating` 톤은 흰 면 + 그림자("Elevation" 표의 말풍선)다. |
| BulletInfo | 점 3, 왼쪽 4, 글자와 6 · 줄 사이 8 · 글자 14(`body-md`, `fg.neutral-muted`). 하위 내용은 짧은 줄 4 × 1로 시작하고 줄 사이 4다. 강조는 굵기 600에 검정 `fg.neutral` 또는 빨강 `bullet-info` `criticalColor`다. |
| Spinner | `md` 40 · 두께 5(전체 페이지 로딩용), `sm` 24 · 두께 3(요소 안) |
| Checkbox | 상자 `md` 20 · `lg` 24, 라운드 6, 체크 아이콘 12 · 14(Ghost 14 · 18), 줄 높이 32 · 36, 라벨 간격 8 |
| Radio | 마크 `md` 20 · `lg` 24, 안쪽 점 8 · 10(비활성 10 · 12), 줄 높이 32 · 36, 라벨 간격 8 |
| Switch | 트랙 `sm` 26×16 · `md` 38×24 · `lg` 52×32, 손잡이 12 · 20 · 26, 트랙 안 여백 2 · 2 · 3, 줄 높이 24 · 24 · 32, 라벨 간격 6 · 8 · 10 |
| Skeleton | 라운드 8 · 16 · full |
| Result | 제목 24(`title-lg`) · 설명 14(`body-md`). 감싸는 영역 아래 여백 160으로 가운데보다 80 위에 둔다. 하단 고정 버튼이 없는 화면은 그 영역 높이만큼 여백을 더해 같은 높이에 놓는다. 아래에 카드 등 내용이 길게 이어지면 가운데 대신 Top bar 아래 40에서 시작한다. |
| Card `weak` | 라운드 12(`radius.md`), 화면의 주인공이면(`level=main`) 16 · 여백 16 · 배경 `bg.neutral-muted` · 테두리 없음 · 제목 16(`label-base`) ~ 내용 8 |
| Card | 제목 18(`title-sm`) · 라운드 16 · 여백 16 · 배경 `bg.layer-default` · 테두리 `stroke.neutral-weak` 1px · 그림자 없음(화면을 대표하는 큰 카드 `elevated`만 `shadow.s1`) · 안 이미지 라운드 `radius.sm` |

- 위 표에 없는 MVP 40개의 세부 값(크기 · 간격 · 색)은 YAML `components`의 "위에 없는 MVP 컴포넌트 값" 묶음이 기준이다

### 컴포넌트별 사용 규칙

**Button**

- 주된 채움 버튼(CTA)은 주황(`bg.brand-solid`)이다
- 채움 버튼은 한 화면에 하나만 둔다

**Banner**

- 화면 맨 위(상단 이미지가 있으면 그 바로 아래)에 둔다. 한 화면에 하나만 둔다.
- 기본은 전체 폭(`full`)이다. 점검 · 인터넷 끊김처럼 화면 전체의 상태를 알릴 때 쓴다.
- 지금 하려는 행동을 다시 하기 전에 알아야 할 안내는 좌우를 띄운 둥근 배너(`inset`)로 둔다(예: 송금이 10초를 넘어 확인 화면으로 돌아왔을 때)
- 화면 전체의 상태나 중요한 메시지를 알린다. 특정 입력칸이나 영역에 대한 안내는 제자리 메시지를 쓴다.
- 톤은 neutral · informative · positive · warning · critical이다. 배경은 `bg.<톤>-weak`, 글자와 아이콘은 `fg.<톤>-contrast`를 쓴다. neutral만 글자 · 아이콘이 `fg.neutral`이다.
- 제목은 선택이고, 쓸 때는 상태를 나타내는 짧은 말로 한다. 내용은 제목을 반복하지 않는다.
- 닫기(X)는 한 번만 보여 줘도 되는 정보에만 쓴다. 경고 · 오류에는 쓰지 않고, 닫은 메시지는 다시 보여 주지 않는다.

**Select**

- 입력용 Select는 입력 버튼(고른 값만 보임)을 누르면 Bottom sheet로 선택 목록이 열린다. 입력창 아래로 펼치는 드롭다운은 쓰지 않는다.
- 고를 조건이 2개 이상이면(기간 + 유형 + 순서 등) 드롭다운을 나란히 두지 않고 글자 버튼 하나로 묶어 시트로 연다. 시트 구성은 `docs/PATTERNS.md` "검색 조건 시트"를 따른다.
- 예외: 고를 조건이 1개이고 글자만 있는 작은 선택(정렬 · 기간처럼 테두리 없는 `plain`)이면 버튼 아래 작은 드롭다운으로 연다. 버튼 글자는 보통 굵기(`body-md`) · 최소 폭 120 · 줄 높이 40 · 고른 항목 `fg.brand-contrast` + 체크.

- 고르는 칸은 고르기 전후 높이가 같다. 로고와 이름만 있는 값(은행)은 `box`에 작은 아이콘을 앞에 두고, 보조 줄까지 있는 값(계좌)만 카드형을 쓴다.
- 은행처럼 로고로 알아보는 값은 시트에서 카드 3열(`sheetLayout=grid`)로 보여 준다. 그 밖의 값은 List item 목록이다.

**Card**

- 회색 카드(`weak`)는 완료 화면의 꼭 볼 값과 유의사항에 쓴다. 어디에 둘지는 `docs/PATTERNS.md`를 따른다.
- 모서리는 `level`로 고른다: 화면의 주인공이면 `main`, 보조 안내면 `sub`
- 그림자(`elevated`)는 화면을 대표하는 큰 카드가 하나만 있을 때 쓴다. 목록 · 작은 카드에는 쓰지 않는다.
- 카드 안 정보 줄은 `CardRows`로 묶는다

**Bottom sheet**

- 위쪽은 아래에 버튼이 있는지로 정한다. 버튼이 없어 고르지 않고 나갈 수 있어야 하는 시트(은행 · 계좌 고르기 · 더보기 · 약관 전문 · 수수료 안내)는 닫기(X), 아래에 버튼이 있는 시트는 핸들을 둔다. 둘을 함께 쓰지 않는다.
- 위험을 알리는 시트는 맨 위에 채움 경고 아이콘(`TriangleAlertFill`)을 두고, 안전한 쪽을 채움 버튼, 위험한 쪽을 그 아래 글자 버튼으로 둔다. 언제 쓰는지는 `docs/UX.md` "위험한 행동"을 따른다.

**Top bar**

- 뒤로가기(화살표)는 늘 왼쪽, 닫기(X)는 늘 오른쪽에 둔다
- 제목은 본문이 왼쪽 정렬이어도 가운데에 둔다. 예외: 뒤로가기 · 닫기가 없는 첫 화면(`align=left`).

**BulletInfo**

- 강조는 문장 일부와 한 줄 전체 둘 다 할 수 있고, 한 줄에는 한 가지만 쓴다
- 빨강은 돈을 잃는 것처럼 매우 위험한 일에만 쓴다. 주황은 쓰지 않는다.
- 점은 글자와 같은 색이다. 한 줄 전체를 강조하면 점도 같은 색이다.

**Select 카드형**

- 계좌 고르기는 자리에 따라 모양을 고른다

  | 자리 | 모양 |
  | --- | --- |
  | 계좌 고르기가 화면의 주요 할 일(해지할 때 받을 계좌 등) | 카드형 Select |
  | 정보 목록 안의 한 줄(송금 확인의 보내는 계좌 등) | List item `info` + 화살표 |
  | 화면 맨 위 요약(거래 검색의 통장 등) | 글자 + 선 화살표 |

- 기본값이 있고 바꿀 수 있는 값 중 로고 · 보조 정보가 있는 것(계좌 · 카드)에 쓴다. 고른 값을 다 보여 주고, 누르면 같은 아이콘의 List item `md` 목록이 Bottom sheet로 열린다. 따로 "바꾸기" 버튼을 두지 않는다.
- 시트 맨 아래 보조 행동("다른 계좌 추가하기")은 꽉 찬 폭 secondary `md`로 CTA보다 약하게 둔다

**Tooltip · 늘 보이는 말풍선**

- Tooltip은 눌러서 여는 짧은 설명이다. 늘 보이는 말풍선(TooltipBubble)은 꼭 알아야 할 손해 · 조건이나 도움 되는 정보 · 혜택을 강조할 때 한 화면에 1개만 쓴다.
- 가리키는 값 바로 아래 12px, 그 값 쪽 끝에 붙이고 꼬리로 가리킨다. 강조는 글자 크기가 아니라 색으로 한다.

**Divider**

- thick은 화면의 큰 영역(보여 주는 영역 · 입력 영역, 요약 · 자세한 정보)을 나눈다. line은 목록이 이어지는 화면에서 묶음을 나눈다.
- 검색창처럼 테두리가 있고 폭을 다 채우는 요소 위에는 구분선을 두지 않는다. 위 내용과 성격이 다르면 `space.32` 32px로 띄운다.

**List item**

- 누르면 시트가 열리는 줄도 다른 화면으로 가는 줄과 같은 화살표(`ChevronRight`)를 쓴다
- `info`는 확인 · 결과 · 상세처럼 항목 이름과 값을 나란히 보여 주는 줄에 쓴다. 합계 줄은 강조(`emphasis`)로 한다. 강조할 값(`highlight`, 예: 금리)은 카드 하나에 하나만 둔다.

**Badge**

- 크기는 `md`가 기본이고, 목록 줄처럼 좁은 자리에는 `sm`을 쓴다
- 톤 6가지: neutral · brand · informative · positive · warning · critical. 스타일 3가지: solid(배경이 복잡하거나 이미지 위, 강하게 강조), outline(중간 강조), weak(반복되는 화면, 카테고리 태그 · 보조 정보).
- 톤별 색: solid = `bg.<톤>-solid` + `fg.on-<톤>-solid`, weak = `bg.<톤>-tint` + `fg.<톤>-contrast`, outline = 테두리 `stroke.<톤>-weak` + 글자 `fg.<톤>`. 예외: brand outline 글자는 `fg.brand-contrast`(`fg.brand`는 글자색으로 쓰지 않음), neutral weak는 `bg.neutral-tint` + `fg.neutral-muted`, neutral outline은 `stroke.neutral-weak` + `fg.neutral-muted`.
- `[결정 필요]` neutral solid 배경. 쓰임새 토큰이 없어서 임시로 `bg.neutral-solid` + `fg.on-neutral-solid`를 쓴다.
- weak는 색이 있는 배경 위에 쓰지 않는다. 브랜드 톤은 브랜드를 드러내는 곳에만 아껴 쓴다.
- 한 대상에 1~2개까지, 라벨은 2~3단어이고 10자를 넘으면 말줄임이다. 눌러지는 요소가 아니다. 실행은 Button, 켜고 끄기는 Switch · Checkbox, 고르기는 Tabs · Radio를 쓴다. 고르는 필터는 Chip을 쓴다.
- 글자 굵기는 weak · solid · outline 모두 600(semibold)이다. 흰 글자 700은 너무 진하고, 12px에서 500은 너무 얇다. 대비는 SEED Badge를 그대로 따르는 예외다. weak 배경은 톤마다 한 단계 진한 `bg.<톤>-tint`를 쓴다. 브랜드 weak(`fg.brand-contrast` 글자, `bg.brand-tint` 배경)는 Lc 54.9로 60에 못 미친다.

**Checkbox · Radio · Switch**

- Checkbox: 크기 `md` · `lg`. 모양은 Square(필수 선택이거나 꼭 알아야 할 때)와 Ghost(필수가 아니고 3개 이하). 상태는 선택 · 미선택 · 일부 선택(Indeterminate). 그룹은 부모를 고르면 자식이 모두 선택되고, 일부만 선택되면 부모가 일부 선택으로 표시된다.
- Radio: 크기 `md` · `lg`. 단일 선택이다. 세로 배치가 기본이다. 기본 선택 여부와 라디오 대신 선택 목록을 쓰는 기준(선택지 개수)은 `docs/UX.md` "어떤 입력 방식을 쓸지"를 따른다.
- Switch: 크기 `sm` · `md` · `lg`(높이 16 · 24 · 32). `sm`은 터치 영역을 높이 24로 잡는다. Switch와 Checkbox 중 무엇을 쓸지는 `docs/UX.md` "어떤 입력 방식을 쓸지"를 따른다. 각 Switch는 독립적으로 동작하고, 비활성이면 마크와 라벨 모두 비활성 색이다.
- 세 가지 모두 라벨을 포함한 영역(목록에 넣으면 행 전체)이 터치 영역이다

**Textarea · 입력 서식**

- Textarea 자동 크기(`autoSize`)는 기본으로 켠다
- Textarea 높이: 자동 크기를 켜면 최소 3줄(95px), 최대는 정하기 나름이다. 끄면 최소 2줄(70px)이고 최대 높이를 반드시 정하며 넘으면 안에서 스크롤된다.
- 주민번호 · 전화번호처럼 형식이 있는 값의 자동 서식은 `docs/UX.md` "입력을 쉽게"를 따른다

**Spinner**

- tone은 neutral(기본) · brand · staticWhite다. staticWhite는 색이 있는 배경이나 이미지 위에 쓴다.
- 버튼 안 Spinner는 tone을 두지 않고 버튼 글자색을 따른다
- 색은 트랙(뒤 고리) `bg.*`, 진행(도는 부분) `fg.*`로 고른다. Spinner 전용 색 이름은 `-track` · `-progress`로 쓰임을 붙인다.

**Tabs**

- 크기 `md` · `sm`. 높이 44(`md`) · 40(`sm`), 좌우 · 상하 여백 10px, 글자 `label-base` 16px(`md`) · `label-md` 14px(`sm`) 굵게. 색은 선택 `fg.neutral`, 미선택 `fg.neutral-subtle`, 비활성 `fg.disabled-subtle`.
- 탭이 5개 이하면 칸을 꽉 채우는 Fill, 6개 이상이거나 라벨이 길면 라벨 길이에 맞추는 Hug를 쓴다. 알림 배지는 여러 탭에 동시에 달지 않고, 내용을 확인하면 사라진다.

## Do's and Don'ts

`/ui-review`가 이 목록을 점검표로 쓴다. "(웹 프로토타입에서 확인 불가)" 표시가 있는 항목은 건너뛴다.

### 토큰

- [ ] 화면과 컴포넌트에는 쓰임새 이름 토큰(`bg.*` · `fg.*` · `stroke.*`)만 쓴다 <!-- 읽는 때: 자동 -->
- [ ] 간격은 `space.*`, 모서리는 `radius.*`만 쓴다 <!-- 읽는 때: 자동 -->
- [ ] 안쪽 라운드는 바깥 라운드 − 여백으로 정하고, 토큰에 없으면 바로 아래 단계 토큰을 쓴다 <!-- 읽는 때: 부품=Card -->
- [ ] `palette.*`를 화면이나 컴포넌트에서 직접 쓰지 않는다 <!-- 읽는 때: 자동 -->
- [ ] 토큰에 없는 색 · 간격 · 모서리 · 그림자 값을 새로 만들지 않는다 <!-- 읽는 때: 자동 -->
- [ ] 다크모드 값을 지금 추가하지 않는다 <!-- 읽는 때: 시스템 -->

### 색 · 글자

- [ ] 글자에 브랜드 색을 쓸 때는 `fg.brand-contrast`를 쓴다
- [ ] `fg.brand`는 글자색으로 쓰지 않는다(Lc 54.8로 기준 60에 못 미침)
- [ ] 연한 배경(`bg.*-weak`) 위 글자는 `fg.*-contrast`를 쓴다 <!-- 읽는 때: 부품=Badge, Banner, Card, Select -->
- [ ] 연한 배경(`bg.*-weak`) 위에 `fg.critical` · `fg.informative` 같은 700단계 글자를 쓰지 않는다 <!-- 읽는 때: 부품=Badge, Banner, Card, Select -->
- [ ] 주황(`bg.brand-solid`) 위 흰 글자는 굵은 버튼 라벨에만 쓴다(APCA Lc 60.1)
- [ ] `fg.brand-contrast`(Lc 66.0)를 두 줄 이상 본문 문장에 쓰지 않는다. 본문은 `fg.neutral`이다.
- [ ] 흰 배경 위 Lc 75 미만 글자색(`fg.neutral-subtle` · `fg.brand-contrast` · `fg.warning` · `fg.positive` · `fg.informative` · `fg.critical`)은 16px 미만이면 굵기 500 이상으로 쓴다. List item 보조 글자(13px 400)는 예외다.
- [ ] `body-sm`(13px)은 List item 보조 글자 · 입력칸 도움말 · 글자 수 · 오류 문구 · Switch `sm` 라벨에만 쓴다
- [ ] 입력용 Select는 Bottom sheet로 연다. 아래로 펼치는 드롭다운은 고를 조건이 1개인 글자만 있는 작은 선택(`plain`)에만 쓴다 <!-- 읽는 때: 부품=Select -->
- [ ] 본문에서 쓰는 글자 크기는 4단계 이내다(Top bar · 하단 고정 버튼은 세지 않는다)
- [ ] 안내 문구는 `fg.neutral-subtle`, 블릿 인포 글자는 `fg.neutral-muted`다
- [ ] 안내 글자 안의 강조는 굵기 600에 검정이나 빨강이고, 주황을 쓰지 않는다. 한 줄에 한 가지만 쓴다. <!-- 읽는 때: 부품=BulletInfo -->
- [ ] 늘 보이는 말풍선과 정보 줄의 강조할 값은 글자를 키우지 않고 `fg.brand-contrast`로 한다. 강조할 값은 카드 하나에 하나다. <!-- 읽는 때: 부품=TooltipBubble, List item -->
- [ ] 약관처럼 긴 글의 본문은 `article-md`이고, 항목 사이가 32다 <!-- 읽는 때: 화면=고정 내용; 상황=약관 -->
- [ ] 아이콘은 Lucide만 쓴다. Lucide에 없는 것은 `src/components/icons/`에 있는 아이콘(채움 모음 · 채운 삼각형 · 채움 경고 삼각형)만 쓴다

### 컴포넌트 · 상태

- [ ] 누르는 영역이 44px 이상이다. 옆 요소와 겹치는 곳은 36px 이상, 컴포넌트 값이 32px로 정해진 것은 32px, 문장 속 링크처럼 더 작은 자리는 `space.touch-min-sm`(24px) 이상이다
- [ ] 누르는 영역을 맞추려고 보이는 크기나 요소 사이 간격을 키우지 않았다
- [ ] 새로 정한 크기 · 간격이 8의 배수, 안 되면 4의 배수나 짝수다. 홀수는 요청받은 값뿐이다 <!-- 읽는 때: 시스템 -->
- [ ] 두꺼운 구분선은 화면 좌우 끝까지, 얇은 구분선은 본문 여백 안쪽에 있다(스크롤할 때 고정되는 영역의 선은 예외) <!-- 읽는 때: 부품=Divider -->
- [ ] 검색창처럼 테두리가 있고 폭을 다 채우는 요소 위에는 구분선이 없다 <!-- 읽는 때: 화면=검색; 부품=Divider -->
- [ ] 배경이 회색인 화면은 Top bar와 상태 바도 같은 회색이다. 화면 전체가 실패면 상단과 본문이 모두 흰색이다. <!-- 읽는 때: 상황=회색 배경 -->
- [ ] 좌우 이동 화살표가 있는 고르기 글자 옆은 채운 삼각형, 그 밖의 고르기 표시는 선 화살표다 <!-- 읽는 때: 상황=좌우 이동 -->
- [ ] 면 색과 바로 뒤 바탕 색이 같으면 `stroke.neutral-weak` 1px 테두리로 구분한다
- [ ] Skeleton에 테두리를 두르지 않고, `bg.layer-basement` 위에 바로 두지 않는다 <!-- 읽는 때: 부품=Skeleton -->
- [ ] 눌림은 `-pressed` 토큰과 150ms 줄어듦으로 표현한다 <!-- 읽는 때: 시스템 -->
- [ ] 비활성 요소에 눌림 · 선택 모양을 겹쳐 쓰지 않는다 <!-- 읽는 때: 시스템 -->
- [ ] 로딩 중인 버튼은 로딩 전과 너비가 같다 <!-- 읽는 때: 시스템 -->
- [ ] 채움 버튼(`button-primary-xl` · `button-primary-md` · `button-critical-xl`)은 한 화면에 하나만 둔다
- [ ] 나란한 두 버튼의 너비는 5:5다. 하단 고정 영역에서 보조 버튼이 "닫기" · "취소" · "다음에"이고 옆이 채움 버튼일 때만 3:7로 한다
- [ ] 화면 요소 사이 간격은 "Layout"에 정한 값(형태별 간격 표 포함)과 컴포넌트 값을 쓰고, 그 밖의 자리는 관계 단계(4 · 8 · 12 · 16 · 24 · 32)에서 고른다
- [ ] 하단 고정 영역은 좌우 16px(`space.screen-margin`) · 위 12px(`space.component-default`) · 아래 16px(`space.16`, 맨 아래가 글자 버튼이면 8px) + 안전 영역, 버튼 사이 12px(`space.12`)이고, 배경은 `bg.layer-default`이며 구분선 · 그림자를 두지 않는다
- [ ] 한 버튼에 앞 아이콘과 뒤 아이콘을 함께 쓰지 않는다
- [ ] Banner는 한 화면에 하나만 둔다 <!-- 읽는 때: 부품=Banner -->
- [ ] Banner는 Top bar 바로 아래(상단 이미지가 있으면 그 아래)에 있다 <!-- 읽는 때: 부품=Banner -->
- [ ] 늘 보이는 말풍선(TooltipBubble)은 한 화면에 하나만 둔다 <!-- 읽는 때: 부품=TooltipBubble -->
- [ ] 계좌 고르기는 자리에 맞는 모양이고(주요 할 일은 카드형 Select, 정보 목록 안은 List item `info`, 화면 맨 위 요약은 글자 + 선 화살표), 따로 "바꾸기" 버튼이 없다 <!-- 읽는 때: 상황=계좌 -->
- [ ] 고르는 칸은 고르기 전후 높이가 같다 <!-- 읽는 때: 부품=Select -->
- [ ] 로고로 알아보는 값(은행)의 시트는 카드 3열이고, 고른 카드는 대표 색 테두리 + `bg.brand-weak`다 <!-- 읽는 때: 부품=Select -->
- [ ] 아래에 버튼이 없는 Bottom sheet는 닫기(X), 버튼이 있으면 핸들이고, 둘을 함께 쓰지 않는다 <!-- 읽는 때: 부품=Bottom sheet, Select -->
- [ ] 위험을 알리는 시트의 경고 아이콘은 채움(`TriangleAlertFill`)이다 <!-- 읽는 때: 상황=위험한 행동 -->
- [ ] 맨 위가 아이콘인 Bottom sheet는 시트 위 끝과 아이콘 사이가 40이다 <!-- 읽는 때: 상황=위험한 행동 -->
- [ ] Top bar의 뒤로가기는 왼쪽, 닫기는 오른쪽에 있다
- [ ] 화면의 주인공 카드는 모서리 16, 보조 안내 카드는 12다 <!-- 읽는 때: 부품=Card -->
- [ ] 누르면 시트가 열리는 줄도 다른 화면으로 가는 줄과 같은 화살표(`ChevronRight`)를 쓴다 <!-- 읽는 때: 부품=List item -->
- [ ] 한 대상에 Badge는 2개 이하고, 라벨은 10자 이하다. Badge는 눌리지 않는다. <!-- 읽는 때: 부품=Badge -->
- [ ] Tabs는 5개 이하면 칸을 꽉 채우고, 6개 이상이거나 라벨이 길면 라벨 길이에 맞춘다 <!-- 읽는 때: 부품=Tabs -->
- [ ] 카드 안 정보 줄 사이는 12, 구분선 위아래는 16이다 <!-- 읽는 때: 부품=Card -->
- [ ] 카드 그림자는 화면을 대표하는 큰 카드 하나에만 있다 <!-- 읽는 때: 부품=Card -->
- [ ] 입력칸 지우기 버튼은 입력하는 중에만 보인다 <!-- 읽는 때: 부품=Input -->
- [ ] 계좌를 고르는 Bottom sheet 안 목록은 List item `md`이고, 맨 아래 보조 행동은 secondary `md`다 <!-- 읽는 때: 상황=계좌 -->
- [ ] 닫을 수 있는 Banner에 경고 · 오류를 담지 않는다 <!-- 읽는 때: 부품=Banner -->
