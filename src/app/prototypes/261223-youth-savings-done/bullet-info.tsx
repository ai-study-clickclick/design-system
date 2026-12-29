import { cn } from "@/components/ui/cn";

// BulletInfo(임시, 공용 컴포넌트로 제안): 안내 문장을 점 목록으로 보여 준다. 유의사항 · 조건 안내처럼 짧은 문장에 쓴다
// 점 4 · 점 ~ 글자 8 · 줄 사이 8 · 점은 첫 줄 높이 가운데 · 점 색 fg.neutral-subtle(글자색과 따로 정한다)
// tone default: body-md fg.neutral-muted · emphasis: 꼭 읽어야 할 문장, label-md에 굵기 600(14px · 600 글자 스타일이 없어 임시로 겹쳐 씀, DESIGN.md "Typography") fg.neutral
export type BulletInfoItem = { text: React.ReactNode; tone?: "default" | "emphasis" };

export function BulletInfo({ items, className }: { items: BulletInfoItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-8", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-8">
          <span aria-hidden className="flex h-(--typography-body-md-line-height) shrink-0 items-center text-neutral-subtle">
            <span className="size-4 rounded-full bg-current" />
          </span>
          <span className={cn("min-w-0 break-keep wrap-anywhere", item.tone === "emphasis" ? "text-label-md font-semibold text-neutral" : "text-body-md text-neutral-muted")}>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
