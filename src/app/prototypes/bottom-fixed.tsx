import { cn } from "@/components/ui/cn";

// 하단 고정 영역: 하단 고정 버튼(Button xl)을 화면 아래에 붙이는 배치. 컴포넌트가 아니라 배치 패턴이다(AGENTS.md "참고 라이브러리")
// 무엇을 둘지는 docs/PATTERNS.md "모든 화면에 공통", 여백 · 배경 · 버튼 너비 비율은 DESIGN.md "Layout"의 하단 고정 영역을 따른다
// 버튼 1개면 폭을 다 채운다. 2개면 기본 5:5, "닫기" · "취소" · "다음에" + 채움만 3:7(ratio="3:7")
// 3:7은 버튼 좌우 여백 때문에 비율이 틀어지지 않게 폭 비율(basis)로 나눈다
// layout="stack": 꽉 찬 채움 버튼 아래에 회색 글자 버튼(TextButton neutral)을 가운데 둔다. "다음에 할게요"처럼 하지 않고 나가는 길(임시, DESIGN.md 추가 전)
// 영역 위 여백(버튼 위)은 투명 → 배경색으로 흐려지고 버튼 위 끝에서 배경색이 된다. 스크롤한 내용이 경계에서 뚝 잘리지 않게 한다(DESIGN.md "Layout"의 위쪽 흐림)
// 본문 맨 아래에는 <BottomFixedSpacer />를 두어 마지막 내용이 가려지지 않게 한다. stack이면 <BottomFixedSpacer layout="stack" />
// fixed라서 프로토타입 틀(ScreenFrame) 안에서는 틀 아래에 붙는다
export function BottomFixed({
  ratio = "5:5",
  layout = "row",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { ratio?: "5:5" | "3:7"; layout?: "row" | "stack" }) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-screen-max bg-(image:--bottom-fixed-fade) px-screen-margin pt-component-default",
        layout === "stack"
          ? "flex-col items-center gap-12 pb-(--bottom-fixed-text-bottom) *:first:w-full *:last:min-h-touch-min-tight"
          : cn("gap-12 pb-(--bottom-fixed-bottom)", ratio === "3:7" ? "*:min-w-0 *:shrink *:first:basis-3/10 *:last:basis-7/10" : "*:flex-1"),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BottomFixedSpacer({ layout = "row" }: { layout?: "row" | "stack" }) {
  return <div aria-hidden className={layout === "stack" ? "h-(--bottom-fixed-stack-height)" : "h-(--bottom-fixed-height)"} />;
}
