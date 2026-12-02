"use client";

import { Popover } from "radix-ui";
import { cn } from "./cn";

// Tooltip: 짧은 설명 말풍선(용어 설명 · 처음 쓰는 기능 안내). 9차 미팅에서 MVP에 넣음
// 휴대폰에는 마우스 올리기가 없어 눌러서 열고, 바깥을 누르면 닫힌다(그래서 Radix Tooltip이 아닌 Popover로 만든다)
// 진한 회색 면(bg.neutral-solid) + 흰 글자 label-sm, 최대 폭 240 · 라운드 radius.sm · 꼬리 12 × 6. 한 문장 안팎으로 쓴다
// 처음 안내처럼 열린 채로 보여 줄 때는 open · onOpenChange로 직접 연다
export type TooltipProps = {
  /** 누르는 대상(물음표 IconButton 등). 버튼 하나여야 한다 */
  children: React.ReactElement;
  content: React.ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

export function Tooltip({ children, content, side = "top", align = "center", open, defaultOpen, onOpenChange, className }: TooltipProps) {
  return (
    <Popover.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>{children}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          data-slot="tooltip"
          role="tooltip"
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={16}
          onOpenAutoFocus={(e) => e.preventDefault()}
          className={cn(
            "z-50 max-w-(--tooltip-max-width) rounded-(--tooltip-rounded) bg-neutral-solid px-(--tooltip-padding-x) py-(--tooltip-padding-y) text-label-sm text-on-neutral-solid outline-none",
            className,
          )}
        >
          {content}
          <Popover.Arrow width={12} height={6} className="fill-(--bg-neutral-solid)" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
