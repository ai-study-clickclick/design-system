import { cn } from "@/components/ui/cn";

// 하단 고정 영역: 하단 고정 버튼(Button lg)을 화면 아래에 붙이는 배치. 컴포넌트가 아니라 배치 패턴이다(AGENTS.md "참고 라이브러리")
// 무엇을 둘지는 docs/PATTERNS.md "모든 화면에 공통", 여백 · 배경 · 버튼 너비 비율은 DESIGN.md "Layout"의 하단 고정 영역을 따른다
// 버튼 1개면 폭을 다 채운다. 2개면 닫기 성격 보조 + 채움은 3:7(ratio="3:7"), 그 밖은 5:5
// layout="stack": 꽉 찬 채움 버튼 아래에 회색 글자 버튼(TextButton neutral)을 가운데 둔다. "다음에 할게요"처럼 하지 않고 나가는 길(임시, DESIGN.md 추가 전)
// 영역 바로 위 24는 배경색 → 투명으로 흐리게 덮어, 스크롤한 내용이 경계에서 뚝 잘리지 않게 한다(DESIGN.md "Layout"의 위쪽 흐림)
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
        "fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-screen-max bg-layer-default px-screen-margin pt-component-default pb-(--bottom-fixed-bottom)",
        "before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-24 before:bg-(image:--bottom-fixed-fade)",
        layout === "stack"
          ? "flex-col items-center gap-4 *:first:w-full *:last:min-h-touch-min"
          : cn("gap-8", ratio === "3:7" ? "*:first:flex-3 *:last:flex-7" : "*:flex-1"),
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
