import { cn } from "./cn";

// BulletInfo: 유의사항 · 조건 안내처럼 짧은 문장을 점 목록으로 보여 준다
// 점 3 · 점 왼쪽 4 · 점 ~ 글자 6 · 줄 사이 8 · 점은 첫 줄 높이 가운데
// 글자 14 · 400 · fg.neutral-muted(배경과 상관없이 같다)
// 강조 tone: 줄 전체(item.tone)나 문장 일부(BulletStrong). 굵기 600이고, 한 줄에는 한 가지만 쓴다. 점은 늘 글자와 같은 색이라 줄 전체를 강조하면 점도 같은 색이다
//   neutral 검정 fg.neutral(기본) · critical 빨강(돈을 잃는 등 매우 위험한 일에만). 색은 배경과 상관없이 같다
// children: 하위 내용. 앞 표시는 짧은 줄(4 × 1, 글자가 아니라 그린 선), 줄 사이 4
export type BulletTone = "neutral" | "critical";
export type BulletInfoItem = { text: React.ReactNode; tone?: BulletTone; children?: React.ReactNode[] };

const MARK = "flex h-(--typography-body-md-line-height) shrink-0 items-center";

const TONE: Record<BulletTone, string> = {
  neutral: "text-neutral",
  critical: "text-(color:--bullet-info-critical-color)",
};

export function BulletStrong({ tone = "neutral", children }: { tone?: BulletTone; children: React.ReactNode }) {
  return <strong className={cn("font-semibold", TONE[tone])}>{children}</strong>;
}

export function BulletInfo({ items, className }: { items: BulletInfoItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-8 pl-4 text-body-md break-keep wrap-anywhere text-neutral-muted", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-6">
          <span aria-hidden className={cn(MARK, item.tone && TONE[item.tone])}>
            <span className="size-(--bullet-info-dot-size) rounded-full bg-current" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <span className={cn(item.tone && ["font-semibold", TONE[item.tone]])}>{item.text}</span>
            {item.children && (
              <ul className="flex flex-col gap-4">
                {item.children.map((child, j) => (
                  <li key={j} className="flex gap-6">
                    <span aria-hidden className={MARK}>
                      <span className="w-4 border-t border-current" />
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
