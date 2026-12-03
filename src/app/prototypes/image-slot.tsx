import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/components/ui/cn";

// 이미지 자리(임시, 4-3): 사진 · 지도 · 동영상처럼 화면에 실제 내용을 넣을 수 없는 영역을 대신한다(docs/BRIEF.md "없는 컴포넌트가 필요할 때")
// 회색 면(bg.neutral-muted) + 라운드 radius.lg + 가운데 아이콘(fg.neutral-subtle, 32). Skeleton과 헷갈리지 않게 움직이지 않는다
// 모양은 DESIGN.md에 정해지기 전까지 임시 값이다. 크기는 쓰는 자리에서 h-* · aspect-*로 정한다
// label은 화면 읽기 프로그램이 읽는 이름이다(예: "가까운 ATM 지도")
export function ImageSlot({
  label,
  icon,
  className,
  ...props
}: React.ComponentProps<"div"> & { label: string; icon?: React.ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("flex w-full items-center justify-center rounded-lg bg-neutral-muted text-neutral-subtle [&_svg]:size-32", className)}
      {...props}
    >
      {icon ?? <ImageIcon aria-hidden />}
    </div>
  );
}
