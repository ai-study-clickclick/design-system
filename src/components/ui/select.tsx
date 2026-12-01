"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { BottomSheet } from "./bottom-sheet";
import { cn } from "./cn";
import { Field, fieldBoxClass, fieldIconClass, useFieldIds, type FieldProps } from "./field";
import { ListItem } from "./list-item";

// Select: 입력 버튼(고른 값만 보임)을 누르면 BottomSheet로 선택 목록이 열린다(box)
// plain(임시)은 버튼 바로 아래에 작은 드롭다운으로 연다. 정렬 · 필터처럼 고를 것이 적고 화면 흐름을 끊지 않아야 할 때
// label · placeholder · errorMessage · invalid · disabled(3-2 비교표)
// variant box(입력칸, 기본) · plain(테두리 없는 작은 글자, 정렬 · 필터 등). plain은 3-2 · DESIGN.md에 없는 임시 추가
// plain 글자는 fg.neutral-muted(box 값보다 한 단계 연하게), 화살표는 box와 같은 fieldIconClass
// 시트 안 선택 목록은 ListItem selected(오른쪽 끝 체크: 꺼짐 · 켜짐)
export type SelectOption = { value: string; label: React.ReactNode; disabled?: boolean };

export type SelectProps = FieldProps & {
  id?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** 시트 제목. 없으면 label을 쓴다 */
  sheetTitle?: React.ReactNode;
  variant?: "box" | "plain";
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
  placeholder = "선택해 주세요",
  sheetTitle,
  variant = "box",
  className,
}: SelectProps) {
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
      onClick={variant === "box" ? () => setOpen(true) : undefined}
      className={
        variant === "box"
          ? cn(fieldBoxClass({ invalid, disabled }), "h-(--input-height) text-left focus-visible:outline-none")
          : cn(
              "inline-flex h-(--select-plain-height) w-fit items-center gap-2 rounded-sm px-4 text-label-md active:bg-transparent-pressed disabled:text-disabled",
              invalid ? "text-critical" : "text-neutral-muted",
            )
      }
    >
      <span className={cn("min-w-0 truncate", variant === "box" && "flex-1", !selected && variant === "box" && "text-placeholder font-(--input-placeholder-font-weight)")}>
        {selected ? selected.label : placeholder}
      </span>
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
                    className="flex h-(--select-menu-item-height) cursor-pointer items-center justify-between gap-12 rounded-(--select-menu-item-rounded) px-12 text-label-md outline-none data-disabled:text-disabled data-highlighted:bg-transparent-pressed data-[state=checked]:text-brand"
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
      {variant === "box" && (
        <BottomSheet open={open} onOpenChange={setOpen} title={sheetTitle ?? label ?? placeholder}>
          <ul role="listbox" aria-label={typeof label === "string" ? label : undefined} className="-mx-(--bottom-sheet-padding)">
            {options.map((o) => {
              const isSelected = o.value === current;
              return (
                <li key={o.value} role="option" aria-selected={isSelected} aria-disabled={o.disabled || undefined}>
                  <ListItem title={o.label} selected={isSelected} disabled={o.disabled} onClick={() => choose(o.value)} />
                </li>
              );
            })}
          </ul>
        </BottomSheet>
      )}
    </Field>
  );
}
