import { cn } from "@/components/ui/cn";

// 하단 고정 영역: 하단 고정 버튼(Button lg)을 화면 아래에 붙이는 배치. 컴포넌트가 아니라 배치 패턴이다(AGENTS.md "참고 라이브러리")
// 무엇을 둘지는 docs/PATTERNS.md "모든 화면에 공통", 여백 · 배경 · 버튼 너비 비율은 DESIGN.md "Layout"의 하단 고정 영역을 따른다
// 버튼 1개면 폭을 다 채운다. 2개면 닫기 성격 보조 + 채움은 3:7(ratio="3:7"), 그 밖은 5:5
// 본문 맨 아래에는 <BottomFixedSpacer />를 두어 마지막 내용이 가려지지 않게 한다
// fixed라서 프로토타입 틀(ScreenFrame) 안에서는 틀 아래에 붙는다
export function BottomFixed({
  ratio = "5:5",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { ratio?: "5:5" | "3:7" }) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-screen-max gap-8 bg-layer-default px-screen-margin pt-component-default pb-(--bottom-fixed-bottom)",
        ratio === "3:7" ? "*:first:flex-3 *:last:flex-7" : "*:flex-1",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BottomFixedSpacer() {
  return <div aria-hidden className="h-(--bottom-fixed-height)" />;
}
