import { cn } from "./cn";

// ProgressBar: 얼마나 찼는지 보여 주는 막대(목표 달성률 · 업로드 · 한도 사용량). 9차 미팅에서 MVP에 넣음
// 여러 단계 흐름의 진행 표시는 Stepper(화면 폭 · Top bar 아래)를 쓰고, 내용 안의 값은 ProgressBar를 쓴다
// 높이 sm 4 · md 8, 끝이 둥근 막대. 트랙 bg.neutral-weak · 채움 tone(brand 기본 · critical: 한도 초과 등)
// 값 글자는 막대에 넣지 않고 바깥(위 · 오른쪽)에 둔다. label은 화면 읽기 프로그램용 이름
export type ProgressBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0 ~ max */
  value: number;
  max?: number;
  size?: "sm" | "md";
  tone?: "brand" | "critical";
  label: string;
};

export function ProgressBar({ value, max = 100, size = "md", tone = "brand", label, className, ...props }: ProgressBarProps) {
  const current = Math.min(Math.max(value, 0), max);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={current}
      data-slot="progress-bar"
      className={cn(
        "w-full overflow-hidden rounded-full bg-neutral-weak",
        size === "sm" ? "h-(--progress-bar-sm-height)" : "h-(--progress-bar-md-height)",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-(--duration-d4) ease-(--timing-function-enter)",
          tone === "brand" ? "bg-brand-solid" : "bg-critical-solid",
        )}
        style={{ width: `${(current / max) * 100}%` }}
      />
    </div>
  );
}
