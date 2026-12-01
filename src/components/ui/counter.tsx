"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "./cn";

// Counter: − / + 로 수량을 하나씩 바꾸는 부품(장바구니 · 예약 인원). MVP 19개 밖 임시 추가
// 진행 막대인 Stepper와 다르다. 이름은 3-2 비교표에서 정하기 전 임시
// 한 덩어리: 회색 바탕(bg.neutral-weak) 안에 − · 숫자 · +. 숫자 칸은 흰 면 + 그림자 s1(SegmentedControl 고른 칸과 같은 방식)
// 높이 40, 아이콘 16, 숫자 label-md · 고정 폭 숫자. 최솟값 · 최댓값에서는 해당 버튼을 끈다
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

const buttonClass =
  "flex h-full w-(--counter-button-width) items-center justify-center rounded-(--counter-item-rounded) text-neutral enabled:active:bg-transparent-pressed disabled:text-disabled [&_svg]:size-(--counter-icon-size)";

export function Counter({ value, onValueChange, min = 0, max = Infinity, step = 1, unit, label, disabled, className, ...props }: CounterProps) {
  const set = (next: number) => onValueChange(Math.min(Math.max(next, min), max));
  return (
    <div
      data-slot="counter"
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex h-(--counter-height) items-stretch rounded-(--counter-rounded) bg-neutral-weak p-(--counter-padding)",
        className,
      )}
      {...props}
    >
      <button type="button" aria-label={`${label} 줄이기`} disabled={disabled || value <= min} onClick={() => set(value - step)} className={buttonClass}>
        <Minus aria-hidden />
      </button>
      <output
        aria-live="polite"
        className={cn(
          "flex min-w-(--counter-value-min-width) items-center justify-center rounded-(--counter-item-rounded) px-8 text-label-md tabular-nums",
          disabled ? "text-disabled" : "bg-layer-default text-neutral shadow-s1",
        )}
      >
        {value}
        {unit}
      </output>
      <button type="button" aria-label={`${label} 늘리기`} disabled={disabled || value >= max} onClick={() => set(value + step)} className={buttonClass}>
        <Plus aria-hidden />
      </button>
    </div>
  );
}
