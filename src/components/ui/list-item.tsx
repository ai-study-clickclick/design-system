"use client";

import { Check, ChevronRight } from "lucide-react";
import { Slot } from "radix-ui";
import { cn } from "./cn";

// ListItem: 글이 주인 항목(알림 · 내역 · 설정 등)의 한 줄
// title · description · prefix · suffix · withArrow · disabled(3-2 비교표)
// 위아래 12 · 좌우 16 · 제목 16(emphasis-lg) · 보조 13(body-sm, fg.neutral-subtle) · 눌림 bg.transparent-pressed
// variant info(정보형): 오른쪽 값이 주인공인 줄(송금 확인 · 거래 상세의 받는 분 · 수수료). title에 항목 이름, suffix에 값을 넣는다
//   줄 높이 40 · 줄 사이 0 · 항목 이름 body-md fg.neutral-muted · 값 body-md fg.neutral 오른쪽 정렬 · 화살표 16(글자와 2). emphasis는 합계 줄(이름 600 · 값 700)
//   highlight는 강조할 값(굵게 + fg.brand-contrast). 카드 하나에 하나만 쓴다
//   카드 안에서는 CardRows로 감싸 줄 높이 대신 줄 사이 12로 둔다
//   누르면 시트가 열리는 줄도 화살표(›)를 쓴다
// 고르는 목록(BottomSheet 선택 등)은 selected를 주면 오른쪽 끝에 체크를 둔다. 꺼짐 fg.unselected · 켜짐 fg.brand(Ghost 체크박스와 같은 모양)
// 오른쪽 값과 화살표 사이는 6(목록 간격의 반), 화살표 20. 앞 요소 Avatar는 size="sm"(40)을 쓴다
export type ListItemProps = Omit<React.HTMLAttributes<HTMLElement>, "title" | "prefix"> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** default: 왼쪽 글자가 주인공 · info: 항목 이름 - 값 한 줄 */
  variant?: "default" | "info";
  /** info에서 합계처럼 강조할 줄 */
  emphasis?: boolean;
  /** info에서 강조할 값(예: 금리). 굵게 + 대표 색 */
  highlight?: boolean;
  /** 왼쪽(Avatar · 아이콘 · 썸네일) */
  prefix?: React.ReactNode;
  /** 오른쪽(Badge · Switch · 값 등) */
  suffix?: React.ReactNode;
  /** 다른 화면으로 이동하는 줄이면 오른쪽 화살표 */
  withArrow?: boolean;
  /** 제목 크기. lg 16(기본) · md 14(거래 내역처럼 오른쪽 값이 주인공인 줄, 임시) */
  size?: "md" | "lg";
  /** 고르는 목록이면 true · false. 오른쪽 끝에 체크(꺼짐 · 켜짐)를 보인다 */
  selected?: boolean;
  disabled?: boolean;
  /** 누를 수 있는 줄. 링크면 asChild로 a/Link를 감싼다 */
  asChild?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
};

export function ListItem({
  title,
  description,
  prefix,
  suffix,
  withArrow,
  selected,
  size = "lg",
  variant = "default",
  emphasis,
  highlight,
  disabled,
  asChild,
  onClick,
  className,
  children,
  ...props
}: ListItemProps) {
  const pressable = !disabled && (asChild || onClick || withArrow);
  const Comp = asChild ? Slot.Root : onClick ? "button" : "div";
  const info = variant === "info";
  const content = info ? (
    <>
      <span className={cn("shrink-0", disabled ? "text-disabled" : emphasis ? "text-label-base font-semibold text-neutral" : "text-body-md text-neutral-muted")}>{title}</span>
      <span className="flex min-w-0 flex-1 items-center justify-end gap-(--list-item-info-suffix-gap)">
        <span className={cn("min-w-0 text-right break-keep", emphasis ? "text-title-sm" : highlight ? "text-label-md" : "text-body-md", disabled ? "text-disabled" : highlight ? "text-brand-contrast" : "text-neutral")}>{suffix}</span>
        {withArrow && <ChevronRight aria-hidden className={cn("size-(--list-item-info-arrow-size) shrink-0", disabled ? "text-disabled" : "text-neutral-subtle")} />}
      </span>
    </>
  ) : (
    <>
      {/* 앞 요소(Avatar · 아이콘)와 제목 사이는 목록 간격 12보다 조금 좁은 10 */}
      <span className="flex min-w-0 flex-1 items-center gap-(--list-item-prefix-gap)">
        {prefix && <span className="flex shrink-0 items-center">{prefix}</span>}
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className={cn(size === "lg" ? "text-emphasis-lg" : "text-emphasis-md", disabled ? "text-disabled" : "text-neutral")}>{title}</span>
          {/* 비활성이어도 설명은 흐리게 하지 않는다. 쓸 수 없는 이유 · 다른 길을 설명에 적기 때문이다(docs/UX.md 흐린 글자에 꼭 알아야 할 정보를 두지 않음) */}
          {description && <span className="text-body-sm text-neutral-subtle">{description}</span>}
        </span>
      </span>
      {(suffix || withArrow || selected !== undefined) && (
        <span className="flex shrink-0 items-center gap-(--list-item-suffix-gap)">
          {suffix && <span className="flex items-center gap-8">{suffix}</span>}
          {withArrow && <ChevronRight aria-hidden className={cn("size-(--chevron-size) shrink-0", disabled ? "text-disabled" : "text-neutral-subtle")} />}
          {selected !== undefined && (
            <Check aria-hidden strokeWidth={3} className={cn("size-(--checkbox-ghost-lg-icon-size) shrink-0", disabled ? "text-disabled" : selected ? "text-brand" : "text-unselected")} />
          )}
        </span>
      )}
    </>
  );
  return (
    <Comp
      data-slot="list-item"
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      {...(Comp === "button" ? { type: "button" as const, disabled } : {})}
      className={cn(
        "flex w-full items-center px-(--list-item-padding-x) text-left",
        info ? cn("gap-(--list-item-info-gap) py-(--list-item-info-padding-y)", pressable ? "min-h-40" : "min-h-(--list-item-info-min-height)") : "gap-12 py-12",
        pressable && "active:bg-transparent-pressed",
        className,
      )}
      {...props}
    >
      {asChild ? children : content}
    </Comp>
  );
}
