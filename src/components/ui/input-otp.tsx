"use client";

import { useRef, useState } from "react";
import { cn } from "./cn";
import { Field, useFieldIds, type FieldProps } from "./field";

// InputOTP: 한 글자씩 나뉜 칸에 숫자를 넣는 입력(인증번호 · 간편 비밀번호). MVP 19개 밖 임시 추가
// 이름은 shadcn/ui InputOTP를 따른다(토스 SplitTextField · 당근 Segmented Text Input과 같은 부품)
// 실제 입력은 보이지 않는 input 하나가 받고, 칸은 보여 주기만 한다(붙여 넣기 · 문자 자동 채움 그대로 됨)
// variant box: 칸 44 × 56(인증번호, 숫자가 보임) · dot: 점 14(비밀번호, 숫자를 가림. 입력하면 채워진 점)
// 지금 넣을 칸은 진한 테두리(입력칸 포커스와 같음), 오류는 빨간 테두리 + 아래 오류 문구(Field)
export type InputOTPProps = FieldProps & {
  id?: string;
  length?: number;
  value: string;
  onValueChange: (value: string) => void;
  /** 다 채우면 한 번 부른다(인증번호 확인 · 비밀번호 확인) */
  onComplete?: (value: string) => void;
  variant?: "box" | "dot";
  autoFocus?: boolean;
  /** label이 없을 때 화면 읽기 프로그램용 이름(예: "간편 비밀번호") */
  "aria-label"?: string;
  className?: string;
};

export function InputOTP({
  id,
  label,
  description,
  errorMessage,
  invalid,
  disabled,
  length = 6,
  value,
  onValueChange,
  onComplete,
  variant = "box",
  autoFocus,
  "aria-label": ariaLabel,
  className,
}: InputOTPProps) {
  const { inputId, messageId } = useFieldIds(id);
  const input = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const chars = value.split("");
  const active = Math.min(value.length, length - 1);

  const change = (raw: string) => {
    const next = raw.replace(/\D/g, "").slice(0, length);
    onValueChange(next);
    if (next.length === length && value.length !== length) onComplete?.(next);
  };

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
      <div data-slot="input-otp" className={cn("relative w-fit", variant === "dot" && "mx-auto")} onClick={() => input.current?.focus()}>
        <input
          ref={input}
          id={inputId}
          value={value}
          onChange={(e) => change(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          inputMode="numeric"
          autoComplete="one-time-code"
          type={variant === "dot" ? "password" : "text"}
          maxLength={length}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-label={label ? undefined : (ariaLabel ?? (variant === "dot" ? "비밀번호" : "인증번호"))}
          aria-invalid={invalid || undefined}
          aria-describedby={description || (invalid && errorMessage) ? messageId : undefined}
          className="absolute inset-0 size-full cursor-default opacity-0"
        />
        {variant === "box" ? (
          <div aria-hidden className="flex gap-(--input-otp-gap)">
            {Array.from({ length }, (_, i) => {
              const current = focused && i === active;
              return (
                <span
                  key={i}
                  className={cn(
                    "flex h-(--input-otp-cell-height) w-(--input-otp-cell-width) items-center justify-center rounded-(--input-otp-rounded) border bg-layer-default text-title-md text-neutral tabular-nums",
                    disabled
                      ? "border-neutral-weak bg-disabled text-disabled"
                      : invalid
                        ? "border-critical-solid ring-1 ring-critical-solid ring-inset"
                        : current
                          ? "border-neutral-contrast ring-1 ring-neutral-contrast ring-inset"
                          : "border-neutral-weak",
                  )}
                >
                  {chars[i] ?? ""}
                </span>
              );
            })}
          </div>
        ) : (
          <div aria-hidden className="flex gap-(--input-otp-dot-gap) py-8">
            {Array.from({ length }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "size-(--input-otp-dot-size) rounded-full",
                  i < value.length ? (invalid ? "bg-critical-solid" : "bg-neutral-solid") : "bg-(--input-otp-dot-empty-color)",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </Field>
  );
}
