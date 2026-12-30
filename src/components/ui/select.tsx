"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { BottomSheet } from "./bottom-sheet";
import { cn } from "./cn";
import { touchArea } from "./press";
import { Field, fieldBoxClass, fieldIconClass, useFieldIds, type FieldProps } from "./field";
import { ListItem } from "./list-item";

// Select: 입력 버튼(고른 값만 보임)을 누르면 BottomSheet로 선택 목록이 열린다(box)
// plain은 버튼 바로 아래에 작은 드롭다운으로 연다. 정렬 · 필터처럼 고를 조건이 1개일 때. 조건이 2개 이상이면 버튼 하나로 묶어 BottomSheet로 연다
// label · placeholder · errorMessage · invalid · disabled(3-2 비교표)
// variant box(입력칸, 기본) · plain(테두리 없는 작은 글자, 정렬 · 필터 등). plain 드롭다운은 DESIGN.md Select 예외(9차 미팅)
// plain 글자는 보통 굵기(body-md) fg.neutral-muted, 화살표는 box와 같은 fieldIconClass
// card(아이콘 + 글자 2줄): 고른 값을 카드처럼 다 보여 주는 입력 버튼. 계좌 · 카드처럼 로고와 보조 정보가 있는 값
//   모서리 radius.lg(입력칸보다 한 단계 둥글게), 시트 목록 사이 4. 테두리 · 포커스 · 오류는 입력칸과 같음(stroke.neutral-weak), 주인 줄 14 굵기 600(카드 · 시트 목록 같게) · 보조 줄 body-sm
//   기본값이 있고 바꿀 수 있는 값에 쓴다. 오른쪽 화살표로 누르면 바뀐다는 것을 알린다. 시트 목록은 ListItem md + 같은 아이콘
// box + smallIcon(아이콘 + 글자 한 줄): 은행처럼 로고와 이름만 있는 값. 고르기 전후 높이가 입력칸 높이(52)로 같다. 아이콘 24, 글자와 8. 보조 줄이 있으면 card를 쓴다
// sheetLayout list(줄 목록, 기본) · grid(카드 3열, 로고 위 · 이름 아래): 은행처럼 로고로 알아보는 값. 카드 사이 12, 고른 카드는 대표 색 테두리 2px + bg.brand-weak
// 시트는 버튼 없이 고르면 닫히므로 닫기(X)를 둔다. sheetFooter가 있으면 핸들이다
// 시트 안 선택 목록은 ListItem selected(오른쪽 끝 체크: 꺼짐 · 켜짐)
export type SelectOption = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
  /** card: 앞 아이콘(은행 로고 등, Avatar sm) */
  icon?: React.ReactNode;
  /** box: 고른 값 앞 작은 아이콘(24). 글자 한 줄만 있는 값에 쓴다. 시트 목록에는 icon이 보인다 */
  smallIcon?: React.ReactNode;
  /** card: 보조 줄(계좌 이름 등) */
  description?: React.ReactNode;
};

export type SelectProps = FieldProps & {
  id?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** 시트 제목. 없으면 label을 쓴다 */
  sheetTitle?: React.ReactNode;
  variant?: "box" | "plain" | "card";
  /** 시트 목록 모양. grid는 로고로 알아보는 값(은행)에만 쓴다 */
  sheetLayout?: "list" | "grid";
  /** 시트 맨 아래 보조 행동(예: "다른 계좌 추가하기") */
  sheetFooter?: React.ReactNode;
  className?: string;
};

export function Select({
  id,
  label,
  description,
  errorMessage,
  invalid,
  disabled,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  sheetTitle,
  variant = "box",
  sheetLayout = "list",
  sheetFooter,
  className,
}: SelectProps) {
  const usesSheet = variant !== "plain";
  const { inputId, messageId } = useFieldIds(id);
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const selected = options.find((o) => o.value === current);

  const choose = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
    setOpen(false);
  };

  const trigger = (
    <button
      id={inputId}
      type="button"
      data-slot="select"
      disabled={disabled}
      aria-haspopup={variant === "plain" ? "menu" : "dialog"}
      aria-expanded={open}
      aria-describedby={description || (invalid && errorMessage) ? messageId : undefined}
      onClick={usesSheet ? () => setOpen(true) : undefined}
      className={
        variant === "card"
          ? cn(fieldBoxClass({ invalid, disabled }), "gap-12 rounded-lg py-16 text-left focus-visible:outline-none active:bg-transparent-pressed")
          : variant === "box"
          ? cn(fieldBoxClass({ invalid, disabled }), "h-(--input-height) text-left focus-visible:outline-none")
          : cn(
              touchArea,
              "relative inline-flex h-(--select-plain-height) w-fit items-center gap-2 rounded-sm px-4 text-body-md active:bg-transparent-pressed disabled:text-disabled",
              invalid ? "text-critical" : "text-neutral-muted",
            )
      }
    >
      {variant === "card" ? (
        <>
          {selected?.icon}
          <span className="flex min-w-0 flex-1 flex-col gap-2">
            <span className={cn("truncate text-strong-md", disabled ? "text-disabled" : selected ? "text-neutral" : "text-placeholder")}>
              {selected ? selected.label : placeholder}
            </span>
            {selected?.description && <span className="truncate text-body-sm text-neutral-subtle">{selected.description}</span>}
          </span>
        </>
      ) : (
      <>
      {variant === "box" && selected?.smallIcon && <span className="flex size-24 shrink-0 items-center justify-center">{selected.smallIcon}</span>}
      <span className={cn("min-w-0 truncate", variant === "box" && "flex-1", !selected && variant === "box" && "text-placeholder font-(--input-placeholder-font-weight)")}>
        {selected ? selected.label : placeholder}
      </span>
      </>
      )}
      <ChevronDown aria-hidden className={cn(fieldIconClass, disabled && "text-disabled")} />
    </button>
  );

  return (
    <Field
      label={label}
      description={description}
      errorMessage={errorMessage}
      invalid={invalid}
      disabled={disabled}
      inputId={inputId}
      messageId={messageId}
      className={className}
    >
      {variant === "plain" ? (
        <DropdownMenu.Root open={open} onOpenChange={setOpen} modal={false}>
          <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              data-slot="select-menu"
              align="start"
              sideOffset={4}
              className="z-50 min-w-(--select-menu-min-width) rounded-(--select-menu-rounded) bg-layer-floating p-4 text-neutral shadow-s2 outline-none"
            >
              <DropdownMenu.RadioGroup value={current} onValueChange={choose}>
                {options.map((o) => (
                  <DropdownMenu.RadioItem
                    key={o.value}
                    value={o.value}
                    disabled={o.disabled}
                    className="flex h-(--select-menu-item-height) cursor-pointer items-center justify-between gap-12 rounded-(--select-menu-item-rounded) px-12 text-label-md outline-none data-disabled:text-disabled data-highlighted:bg-transparent-pressed data-[state=checked]:text-brand-contrast"
                  >
                    {o.label}
                    <DropdownMenu.ItemIndicator>
                      <Check aria-hidden className="size-(--select-menu-icon-size)" />
                    </DropdownMenu.ItemIndicator>
                  </DropdownMenu.RadioItem>
                ))}
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      ) : (
        trigger
      )}
      {usesSheet && (
        <BottomSheet open={open} onOpenChange={setOpen} title={sheetTitle ?? label ?? placeholder} footer={sheetFooter}>
          {sheetLayout === "grid" ? (
            <ul role="listbox" aria-label={typeof label === "string" ? label : undefined} className="grid grid-cols-3 gap-12">
              {options.map((o) => {
                const isSelected = o.value === current;
                return (
                  <li key={o.value} role="option" aria-selected={isSelected} aria-disabled={o.disabled || undefined}>
                    <button
                      type="button"
                      disabled={o.disabled}
                      onClick={() => choose(o.value)}
                      className={cn(
                        "flex w-full flex-col items-center gap-8 rounded-md border px-4 py-16 text-label-sm text-neutral disabled:text-disabled",
                        isSelected
                          ? "border-(--fg-brand) bg-brand-weak ring-1 ring-(color:--fg-brand) ring-inset active:bg-brand-weak-pressed"
                          : "border-neutral-weak bg-layer-default active:bg-layer-default-pressed",
                      )}
                    >
                      {o.icon}
                      {o.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
          <ul role="listbox" aria-label={typeof label === "string" ? label : undefined} className={cn("-mx-(--bottom-sheet-padding)", variant === "card" && "flex flex-col gap-4")}>
            {options.map((o) => {
              const isSelected = o.value === current;
              return (
                <li key={o.value} role="option" aria-selected={isSelected} aria-disabled={o.disabled || undefined}>
                  <ListItem
                    size={variant === "card" ? "md" : undefined}
                    prefix={o.icon}
                    description={o.description}
                    title={variant === "card" ? <span className="text-strong-md">{o.label}</span> : o.label}
                    selected={isSelected} disabled={o.disabled} onClick={() => choose(o.value)} />
                </li>
              );
            })}
          </ul>
          )}
        </BottomSheet>
      )}
    </Field>
  );
}
