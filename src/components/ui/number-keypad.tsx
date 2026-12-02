"use client";

import { useId } from "react";
import { cn } from "./cn";

// NumberKeypad: 화면에 그리는 숫자 자판(간편 비밀번호 · 금액 입력). 9차 미팅에서 MVP에 넣음
// 휴대폰 자판을 띄우지 않고 화면 아래에 고정한다. 3 × 4: 1~9 · 왼쪽 아래 extraKey(없으면 빈칸) · 0 · 지우기
// 키 높이 56 · 숫자 title-md(extraKey가 "00"처럼 숫자면 같은 크기, "전체 삭제"처럼 글자면 label-md) · 눌림 bg.transparent-pressed · 지우기 아이콘 24(채운 모양). 글자 키("전체 삭제")는 fg.neutral-subtle, 지우기 아이콘은 그보다 연한 fg.unselected. 전체 지우기가 필요하면 extraKey로 준다
export type NumberKeypadProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  onKeyPress: (digit: string) => void;
  onDelete: () => void;
  /** 왼쪽 아래 키(예: 금액 입력의 "00", 비밀번호의 "전체 삭제") */
  extraKey?: { label: string; onPress: () => void };
  disabled?: boolean;
};

// 채운 지우기 아이콘. Lucide Delete와 같은 모양을 채운 버전이다(Lucide는 선 아이콘만 있음). 가운데 X는 뚫어서 바탕색이 보인다
function DeleteSolid({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <mask id={id}>
        <rect width="24" height="24" fill="white" />
        <path d="m12 9.5 5 5m0-5-5 5" stroke="black" strokeWidth={2} strokeLinecap="round" />
      </mask>
      <path d="M10 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H10a2 2 0 0 1-1.5-.7L2.4 13.3a2 2 0 0 1 0-2.6l6.1-6A2 2 0 0 1 10 4Z" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

const keyClass =
  "flex h-(--number-keypad-key-height) items-center justify-center rounded-md text-title-md text-neutral select-none enabled:active:bg-transparent-pressed disabled:text-disabled";

export function NumberKeypad({ onKeyPress, onDelete, extraKey, disabled, className, ...props }: NumberKeypadProps) {
  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <div data-slot="number-keypad" role="group" aria-label="숫자 자판" className={cn("grid grid-cols-3 bg-layer-default", className)} {...props}>
      {digits.map((d) => (
        <button key={d} type="button" disabled={disabled} className={keyClass} onClick={() => onKeyPress(d)}>
          {d}
        </button>
      ))}
      {extraKey ? (
        <button type="button" disabled={disabled} className={cn(keyClass, !/^\d+$/.test(extraKey.label) && "text-label-md text-neutral-subtle")} onClick={extraKey.onPress}>
          {extraKey.label}
        </button>
      ) : (
        <span aria-hidden />
      )}
      <button type="button" disabled={disabled} className={keyClass} onClick={() => onKeyPress("0")}>
        0
      </button>
      <button type="button" disabled={disabled} aria-label="지우기" className={cn(keyClass, "text-(--number-keypad-delete-icon-color)")} onClick={onDelete}>
        <DeleteSolid className="size-(--number-keypad-icon-size)" />
      </button>
    </div>
  );
}
