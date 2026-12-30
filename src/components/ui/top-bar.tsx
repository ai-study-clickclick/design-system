"use client";

import { ChevronLeft, X } from "lucide-react";
import { cn } from "./cn";
import { IconButton, type IconButtonProps } from "./icon-button";

// TopBar: 화면 맨 위 제목 줄. 높이 44, 당근 AppBar 참고
// title · left(뒤로가기만) · right(닫기 · 아이콘 버튼) · tone default · basement · transparent
// align center(가운데 18, 기본) · left(뒤로가기 · 닫기가 없는 첫 화면: 왼쪽 24, 줄 아래쪽에 맞춤)
// 뒤로가기(화살표)는 늘 왼쪽, 닫기(X)는 늘 오른쪽에 둔다. 닫기를 left에 넣지 않는다
// 뒤로가기와 닫기 중 무엇을 쓸지는 docs/UX.md "뒤로가기와 닫기는 다르다"
// 스크롤해도 화면 맨 위에 붙어 있다(sticky). 아래에 Tabs가 있으면 prototypes의 ScrollHeader로 함께 감싼다(내리면 TopBar만 사라지고 Tabs는 남음)
// 아이콘은 top-bar-icon-size(24). 뒤로가기 · 닫기는 선 하나짜리라 작아 보여 top-bar-icon-optical-size(26)로 보정한다. 선 굵기는 다른 아이콘과 같은 2px(icon-fixed-stroke)
export type TopBarProps = Omit<React.ComponentProps<"header">, "title"> & {
  title?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** basement: 배경이 회색(bg.layer-basement)인 화면 · transparent: 이미지 위 등 배경 없이 */
  tone?: "default" | "basement" | "transparent";
  /** left: 뒤로가기 · 닫기가 없는 첫 화면 */
  align?: "center" | "left";
};

export function TopBar({ title, left, right, tone = "default", align = "center", className, ...props }: TopBarProps) {
  const start = align === "left";
  return (
    <header
      data-slot="top-bar"
      data-tone={tone}
      className={cn(
        "sticky top-0 z-20 flex h-(--top-bar-height) w-full shrink-0 items-center",
        start ? "pr-(--top-bar-padding) pl-screen-margin" : "px-(--top-bar-padding)",
        tone === "default" ? "bg-layer-default text-neutral" : tone === "basement" ? "bg-layer-basement text-neutral" : "bg-transparent",
        className,
      )}
      {...props}
    >
      {start ? (
        title && <h1 className="min-w-0 flex-1 self-end truncate text-title-lg">{title}</h1>
      ) : (
        <div className="z-10 flex min-w-touch-min-tight items-center">{left}</div>
      )}
      {title && !start && (
        <h1 className="pointer-events-none absolute inset-x-0 mx-auto max-w-2/3 truncate text-center text-title-sm">{title}</h1>
      )}
      <div className="z-10 ml-auto flex min-w-touch-min-tight items-center justify-end">{right}</div>
    </header>
  );
}

/** TopBar 안 아이콘 버튼. IconButton md(보이는 크기 40). 누르는 영역은 높이 44, 버튼끼리 붙어 있어 폭은 40, 안의 아이콘은 top-bar-icon-size(24) */
export function TopBarIconButton({ className, ...props }: IconButtonProps) {
  return <IconButton size="md" variant="ghost" className={cn("before:inset-x-0 [&_svg]:size-(--top-bar-icon-size)", className)} {...props} />;
}

export function TopBarBackButton({ label = "뒤로가기", ...props }: Omit<IconButtonProps, "aria-label"> & { label?: string }) {
  return (
    <TopBarIconButton aria-label={label} {...props} className={cn("[&_svg]:size-(--top-bar-icon-optical-size)", props.className)}>
      <ChevronLeft aria-hidden className="icon-fixed-stroke" />
    </TopBarIconButton>
  );
}

export function TopBarCloseButton({ label = "닫기", ...props }: Omit<IconButtonProps, "aria-label"> & { label?: string }) {
  return (
    <TopBarIconButton aria-label={label} {...props} className={cn("[&_svg]:size-(--top-bar-icon-optical-size)", props.className)}>
      <X aria-hidden className="icon-fixed-stroke" />
    </TopBarIconButton>
  );
}
