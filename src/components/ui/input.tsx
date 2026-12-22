"use client";

import { X } from "lucide-react";
import { cn } from "./cn";
import { Field, fieldBoxClass, useFieldIds, type FieldProps } from "./field";

// Input: 한 줄 입력. 높이 52 하나라 size 없음
// label · placeholder · description · errorMessage · invalid · disabled · prefix · suffix · onClear
// onClear를 주면 입력한 글자가 있을 때만 오른쪽 끝에 지우기 버튼(원 24 · X 12 · 누르는 영역 32)이 보인다. value와 함께 쓴다
export type InputProps = Omit<React.ComponentProps<"input">, "prefix"> &
  FieldProps & {
    /** 입력칸 안 왼쪽(아이콘 · 단위 등) */
    prefix?: React.ReactNode;
    /** 입력칸 안 오른쪽(단위 · 지우기 버튼 등) */
    suffix?: React.ReactNode;
    /** 지우기 버튼을 눌렀을 때. value를 비운다 */
    onClear?: () => void;
  };

export function Input({
  id,
  label,
  description,
  errorMessage,
  invalid,
  disabled,
  prefix,
  suffix,
  onClear,
  className,
  ...props
}: InputProps) {
  const { inputId, messageId } = useFieldIds(id);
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
      <div className={cn(fieldBoxClass({ invalid, disabled }), "h-(--input-height)")}>
        {prefix && <span className="flex shrink-0 items-center text-neutral-subtle">{prefix}</span>}
        <input
          id={inputId}
          data-slot="input"
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={description || (invalid && errorMessage) ? messageId : undefined}
          className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-placeholder placeholder:font-(--input-placeholder-font-weight) focus-visible:outline-none disabled:cursor-not-allowed"
          {...props}
        />
        {onClear && props.value && !disabled && (
          <button
            type="button"
            aria-label="지우기"
            onClick={onClear}
            className="relative flex size-(--input-clear-size) shrink-0 items-center justify-center rounded-full bg-(--input-clear-background-color) text-(--input-clear-icon-color) before:absolute before:-inset-4 before:content-['']"
          >
            <X aria-hidden className="size-(--input-clear-icon-size)" />
          </button>
        )}
        {suffix && <span className="flex shrink-0 items-center text-neutral-subtle">{suffix}</span>}
      </div>
    </Field>
  );
}
