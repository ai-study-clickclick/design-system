"use client";

import { useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "./cn";
import { cssTime } from "./css-var";
import { usePressScale } from "./press";
import { Spinner } from "./spinner";

// Button: variant primary · primaryWeak · neutral · secondary · critical · outline · staticWhiteWeak, size xs(32) · sm(36) · md(40) · lg(48) · xl(56). 44보다 낮으면 누르는 영역을 44로 넓힌다
// primaryWeak(연한 대표 컬러) · neutral(진한 회색) · staticWhiteWeak(어두운 면 위 흰 막)은 3-2 비교표에 없는 임시 추가
// 폭은 Button이 아니라 놓는 자리가 정한다(fullWidth 없음, 3-2 비교표 결정 3)
// 채움 버튼은 한 화면에 하나(DESIGN.md "컴포넌트별 사용 규칙")
// 44보다 낮은 크기는 보이는 높이는 그대로 두고 누르는 영역만 위아래로 넓혀 44를 맞춘다(DESIGN.md "Layout" 누르는 영역)
const hit = "after:absolute after:inset-x-0 after:top-1/2 after:h-touch-min after:-translate-y-1/2 after:content-['']";

const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-8 whitespace-nowrap select-none disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-brand-solid text-on-brand-solid active:bg-brand-solid-pressed disabled:bg-disabled disabled:text-disabled",
        primaryWeak: "bg-brand-weak text-brand-contrast active:bg-brand-weak-pressed disabled:bg-disabled disabled:text-disabled",
        neutral: "bg-neutral-solid text-on-neutral-solid active:bg-neutral-solid-pressed disabled:bg-disabled disabled:text-disabled",
        secondary: "bg-button-weak text-neutral active:bg-button-weak-pressed disabled:bg-disabled disabled:text-disabled",
        critical: "bg-critical-solid text-on-critical-solid active:bg-critical-solid-pressed disabled:bg-disabled disabled:text-disabled",
        // 어두운 면(Toast 등) 위에 놓는 흰 막 버튼(임시)
        staticWhiteWeak: "bg-static-white-weak text-static-white active:bg-static-white-weak-pressed disabled:bg-disabled disabled:text-disabled",
        // outline 테두리는 stroke.neutral-weak(neutral-muted는 너무 흐려 한 단계 진하게)
        outline: "border border-neutral-weak bg-transparent text-neutral active:bg-transparent-pressed disabled:text-disabled",
      },
      size: {
        xl: "h-(--button-primary-xl-height) rounded-(--button-xl-rounded) px-24 text-label-lg",
        lg: "h-(--button-lg-height) rounded-(--button-lg-rounded) px-20 text-label-base",
        md: "h-(--button-primary-md-height) rounded-(--button-md-rounded) px-16 text-label-md " + hit,
        sm: "h-(--button-sm-height) rounded-(--button-sm-rounded) px-14 text-label-md " + hit,
        xs: "h-(--button-xs-height) rounded-(--button-xs-rounded) px-12 text-label-md " + hit,
      },
    },
    defaultVariants: { variant: "primary", size: "xl" },
  },
);

// 로딩이 1초를 넘으면 배경을 -pressed로 고정한다(DESIGN.md "상태와 피드백"의 로딩)
const loadingBackground = {
  primary: "bg-brand-solid-pressed",
  primaryWeak: "bg-brand-weak-pressed",
  neutral: "bg-neutral-solid-pressed",
  secondary: "bg-button-weak-pressed",
  critical: "bg-critical-solid-pressed",
  outline: "bg-transparent-pressed",
  staticWhiteWeak: "bg-static-white-weak-pressed",
} as const;

// DESIGN.md "로딩과 알림 시간": 1초가 지나야 Spinner를 보이고, 한 번 보이면 최소 0.4초는 유지한다(깜빡임 방지)
// 값은 토큰(--loading-delay · --loading-min-visible, DESIGN.md loading)에서 읽는다. 괄호 안 숫자는 토큰을 못 읽을 때만 쓴다
const loadingDelay = () => cssTime("--loading-delay", 1000);
const loadingMinVisible = () => cssTime("--loading-min-visible", 400);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** 누른 뒤 처리 중. 바로 다시 누를 수 없고, 1초가 넘으면 글자 대신 Spinner를 보인다 */
    loading?: boolean;
    /** 링크 등 다른 요소를 버튼 모양으로 쓸 때 */
    asChild?: boolean;
  };

export function Button({
  variant,
  size,
  loading = false,
  asChild = false,
  disabled,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const press = usePressScale<HTMLButtonElement>();
  const [showSpinner, setShowSpinner] = useState(false);

  const shownAt = useRef(0);

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        shownAt.current = Date.now();
        setShowSpinner(true);
      }, loadingDelay());
      return () => clearTimeout(timer);
    }
    if (!showSpinner) return;
    const timer = setTimeout(() => setShowSpinner(false), Math.max(0, loadingMinVisible() - (Date.now() - shownAt.current)));
    return () => clearTimeout(timer);
  }, [loading, showSpinner]);

  // 처리 중(Spinner 유지 시간 포함)에는 마우스 · 터치 · 키보드 모두 다시 누를 수 없다(docs/UX.md "처리 중인 행동")
  const busy = loading || showSpinner;
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (busy) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      disabled={disabled}
      className={cn(
        buttonVariants({ variant, size }),
        busy && "pointer-events-none",
        showSpinner && loadingBackground[variant ?? "primary"],
        className,
      )}
      {...(disabled || busy ? {} : press)}
      {...props}
      onClick={handleClick}
    >
      {showSpinner ? (
        <>
          <span className="invisible inline-flex items-center gap-8">{children}</span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner size="sm" tone="inherit" />
          </span>
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { buttonVariants };
