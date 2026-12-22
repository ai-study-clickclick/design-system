import { cn } from "./cn";

// Divider: 내용 사이를 나누는 줄. 9차 미팅에서 MVP에 넣음
// variant line(1px, stroke.neutral-muted): 목록 · 묶음 사이 · thick(10, bg.layer-basement): 화면 안 큰 구역 사이
// line은 좌우를 본문 여백만큼 띄우고(mx-screen-margin w-auto), thick은 화면 좌우 끝까지 간다. 예외: 스크롤할 때 위에 고정되는 영역의 아래 선은 끝까지 가도 된다
// orientation vertical은 line만(글자 사이 세로줄, 굵기 2 · 높이 12) · variant dot: 글자 사이 점(bullet, 3)
export type DividerProps = React.ComponentProps<"div"> & {
  variant?: "line" | "thick" | "dot";
  orientation?: "horizontal" | "vertical";
};

export function Divider({ variant = "line", orientation = "horizontal", className, ...props }: DividerProps) {
  const vertical = orientation === "vertical" && variant === "line";
  return (
    <div
      role="separator"
      aria-orientation={vertical || variant === "dot" ? "vertical" : "horizontal"}
      data-slot="divider"
      className={cn(
        "shrink-0",
        variant === "thick"
          ? "h-(--divider-thick-height) w-full bg-layer-basement"
          : variant === "dot"
            ? "size-(--divider-dot-size) rounded-full bg-(--fg-neutral-progress)"
            : vertical
            ? "h-(--divider-vertical-height) w-(--divider-vertical-width) bg-(--stroke-neutral-muted)"
            : "h-px w-full bg-(--stroke-neutral-muted)",
        className,
      )}
      {...props}
    />
  );
}
