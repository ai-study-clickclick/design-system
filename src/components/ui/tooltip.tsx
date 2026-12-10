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

// TooltipBubble(임시): 눌러서 여는 Tooltip과 달리 화면에 늘 보이는 말풍선. 가리키는 대상(금액 등) 가까이에 두고 꼬리로 가리킨다
// tone brandWeak: 꼭 알아야 할 것 · 도움 되는 것 · 알릴 혜택을 강조. 배경 bg.brand-weak, 제목 14 · 600 fg.brand-contrast, 설명 body-sm fg.neutral-muted
// tone brandTint: brandWeak보다 한 단계 진한 면 bg.brand-tint(brand-200), 글자는 brandWeak와 같다
// tone floating: 흰 면(bg.layer-floating) + 그림자 shadow.bubble(꼬리까지), 모서리 radius.md(Tooltip보다 한 단계 둥글게). 제목 fg.brand-contrast, 설명 fg.neutral-muted
// tone neutral: Tooltip과 같은 진한 회색 면
// 강조는 글자 크기가 아니라 색으로 한다. 한 화면에 1개만 쓴다
// tailSide: 꼬리가 나오는 쪽(top · bottom), tailAlign: 꼬리 가로 위치(start · center · end, 끝에서 24)
export type TooltipBubbleProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "brandWeak" | "brandTint" | "floating" | "neutral";
  tailSide?: "top" | "bottom";
  tailAlign?: "start" | "center" | "end";
};

export function TooltipBubble({
  title,
  description,
  tone = "brandWeak",
  tailSide = "top",
  tailAlign = "end",
  className,
  ...props
}: TooltipBubbleProps) {
  const brand = tone !== "neutral";
  return (
    <div
      data-slot="tooltip-bubble"
      className={cn(
        "relative flex flex-col gap-2 px-12 py-8",
        tone === "floating" ? "rounded-md bg-layer-floating drop-shadow-(--shadow-bubble)" : "rounded-(--tooltip-rounded)",
        tone === "brandWeak" && "bg-brand-weak",
        tone === "brandTint" && "bg-brand-tint",
        tone === "neutral" && "bg-neutral-solid",
        tailSide === "top" ? "mt-6" : "mb-6",
        className,
      )}
      {...props}
    >
      <svg
        aria-hidden
        width={12}
        height={6}
        viewBox="0 0 12 6"
        className={cn(
          "absolute",
          tone === "brandWeak" ? "fill-(--bg-brand-weak)" : tone === "brandTint" ? "fill-(--bg-brand-tint)" : tone === "floating" ? "fill-(--bg-layer-floating)" : "fill-(--bg-neutral-solid)",
          tailSide === "top" ? "bottom-full rotate-180" : "top-full",
          tailAlign === "start" ? "left-24" : tailAlign === "end" ? "right-24" : "left-1/2 -translate-x-1/2",
        )}
      >
        <path d="M0 0h12L6 6z" />
      </svg>
      <p className={cn("text-label-md font-semibold whitespace-pre-line", brand ? "text-brand-contrast" : "text-on-neutral-solid")}>{title}</p>
      {description && <p className={cn("text-body-sm", brand ? "text-neutral-muted" : "text-on-neutral-solid")}>{description}</p>}
    </div>
  );
}
