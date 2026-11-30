"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "./cn";
import { IconButton } from "./icon-button";

// Counter: − / + 로 수량을 하나씩 바꾸는 부품(장바구니 · 예약 인원). MVP 19개 밖 임시 추가
// 진행 막대인 Stepper와 다르다. 이름은 3-2 비교표에서 정하기 전 임시
// 버튼은 IconButton sm weak(32, 누르는 영역 44), 숫자는 label-lg · 고정 폭 숫자. 최솟값 · 최댓값에서는 해당 버튼을 끈다
export type CounterProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** 숫자 뒤에 붙는 단위(예: "명", "개") */
  unit?: string;
  /** 무엇의 수량인지. 화면 읽기 프로그램이 "인원 2명"처럼 읽는다 */
  label: string;
  disabled?: boolean;
};

export function Counter({ value, onValueChange, min = 0, max = Infinity, step = 1, unit, label, disabled, className, ...props }: CounterProps) {
  const set = (next: number) => onValueChange(Math.min(Math.max(next, min), max));
  return (
    <div data-slot="counter" role="group" aria-label={label} className={cn("inline-flex items-center gap-(--counter-gap)", className)} {...props}>
      <IconButton size="sm" variant="weak" aria-label={`${label} 줄이기`} disabled={disabled || value <= min} onClick={() => set(value - step)}>
        <Minus aria-hidden />
      </IconButton>
      <output
        aria-live="polite"
        className={cn("min-w-(--counter-value-min-width) text-center text-label-lg tabular-nums", disabled ? "text-disabled" : "text-neutral")}
      >
        {value}
        {unit}
      </output>
      <IconButton size="sm" variant="weak" aria-label={`${label} 늘리기`} disabled={disabled || value >= max} onClick={() => set(value + step)}>
        <Plus aria-hidden />
      </IconButton>
    </div>
  );
}
