import { cn } from "./cn";

// NotificationBadge: 새 소식이 있다는 빨간 점 · 숫자(하단 탭 · 알림 아이콘 위). MVP 19개 밖 임시 추가
// 상태 · 분류를 적는 Badge와 다르다. 이름은 당근 SEED Notification Badge를 따른다
// count가 없으면 점 8, 있으면 높이 16 숫자(99 넘으면 "99+"). 색 bg.critical-solid + fg.on-critical-solid
// children을 주면 그 오른쪽 위에 겹쳐 둔다. label은 화면 읽기 프로그램용(예: "새 알림 3개")
export type NotificationBadgeProps = Omit<React.ComponentProps<"span">, "children"> & {
  count?: number;
  max?: number;
  label?: string;
  children?: React.ReactNode;
};

export function NotificationBadge({ count, max = 99, label, children, className, ...props }: NotificationBadgeProps) {
  const text = count === undefined ? null : count > max ? `${max}+` : String(count);
  const mark = (
    <span
      data-slot="notification-badge"
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-critical-solid text-on-critical-solid",
        text === null
          ? "size-(--notification-badge-dot-size)"
          : "h-(--notification-badge-count-height) min-w-(--notification-badge-count-height) px-(--notification-badge-count-padding-x) text-caption tabular-nums",
        children !== undefined && "absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 ring-2 ring-(--bg-layer-default)",
        className,
      )}
      {...props}
    >
      {text}
    </span>
  );
  if (children === undefined) return mark;
  return (
    <span className="relative inline-flex">
      {children}
      {(count === undefined || count > 0) && mark}
    </span>
  );
}
