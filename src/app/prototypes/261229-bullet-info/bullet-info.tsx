import { cn } from "@/components/ui/cn";

// BulletInfo(임시, 공용 컴포넌트로 제안): 유의사항 · 조건 안내처럼 짧은 문장을 점 목록으로 보여 준다
// 점 3(Divider 점과 같은 토큰) · 점 왼쪽 4 · 점 ~ 글자 6 · 줄 사이 8 · 점은 첫 줄 높이 가운데
// 글자 14 · 500 · fg.neutral-subtle(16px 미만의 이 색은 굵기 500 이상, DESIGN.md "Typography")
// emphasis: 줄 전체를 굵게(600) · fg.neutral로. 문장 일부만 굵게 하려면 text에 BulletStrong을 쓴다
// children: 하위 내용. 앞 표시는 짧은 줄(6 × 1), 줄 사이 4
export type BulletInfoItem = { text: React.ReactNode; emphasis?: boolean; children?: React.ReactNode[] };

const MARK = "flex h-(--typography-emphasis-md-line-height) shrink-0 items-center text-neutral-subtle";

export function BulletStrong({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-neutral">{children}</strong>;
}

export function BulletInfo({ items, className }: { items: BulletInfoItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-8 pl-4 text-emphasis-md break-keep wrap-anywhere text-neutral-subtle", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-6">
          <span aria-hidden className={MARK}>
            <span className="size-(--divider-dot-size) rounded-full bg-current" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <span className={cn(item.emphasis && "font-semibold text-neutral")}>{item.text}</span>
            {item.children && (
              <ul className="flex flex-col gap-4">
                {item.children.map((child, j) => (
                  <li key={j} className="flex gap-6">
                    <span aria-hidden className={MARK}>
                      <span className="w-6 border-t border-current" />
                    </span>
                    <span className="min-w-0 flex-1">{child}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
