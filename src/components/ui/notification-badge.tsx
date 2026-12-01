import { cn } from "./cn";

// NotificationBadge: 새 소식이 있다는 빨간 점 · 숫자(하단 탭 · 알림 아이콘 위). MVP 19개 밖 임시 추가
// 상태 · 분류를 적는 Badge와 다르다. 이름은 당근 SEED Notification Badge를 따른다
// count가 없으면 점 8, 있으면 높이 18 숫자(좌우 5, 99 넘으면 "99+"). 색 bg.critical-solid + fg.on-critical-solid
// children에는 버튼이 아니라 아이콘(24)을 넣는다. 버튼(40)에 붙이면 아이콘과 떨어져 보인다(IconButton 안에서 아이콘을 감싼다)
// 점은 아이콘 오른쪽 위 모서리에 가운데를 맞춰 아이콘 선과 띄우고, 숫자는 아이콘 어깨에 살짝 겹친다. label은 화면 읽기 프로그램용(예: "새 알림 3개")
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
        children !== undefined && "absolute top-0 right-0 ring-2 ring-(--bg-layer-default)",
        children !== undefined && (text === null ? "translate-x-1/2 -translate-y-1/2" : "translate-x-2/5 -translate-y-2/5"),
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
