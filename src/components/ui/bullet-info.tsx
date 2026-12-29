import { cn } from "./cn";

// BulletInfo(블릿 인포, 팀 검토 전): 유의사항 · 조건 안내처럼 짧은 문장을 점 목록으로 보여 준다
// 점 3(Divider 점과 같은 토큰) · 점 왼쪽 4 · 점 ~ 글자 6 · 줄 사이 8 · 점은 첫 줄 높이 가운데
// 글자 14 · 400 · fg.neutral-muted(배경과 상관없이 같다)
// 강조 tone: 줄 전체(item.tone)나 문장 일부(BulletStrong). 굵기 600이고, 줄 전체를 강조하면 점도 같은 색이다
//   neutral 검정 fg.neutral(기본) · brand 주황 fg.brand-contrast(혜택 · 꼭 볼 값) · critical 빨강(돈을 잃는 등 매우 위험한 일에만)
//   강조 색은 배경과 상관없이 같다. 빨강은 흰 배경 · 회색 배경 모두 대비 60을 넘는 가장 연한 red-800이다. 쓰임새 토큰이 없어 기본 색표를 바로 쓴다(새로 만들지 않음, 사람이 정함)
// children: 하위 내용. 앞 표시는 짧은 줄(4 × 1, 글자가 아니라 그린 선), 줄 사이 4
export type BulletTone = "neutral" | "brand" | "critical";
export type BulletInfoItem = { text: React.ReactNode; tone?: BulletTone; children?: React.ReactNode[] };

const MARK = "flex h-(--typography-body-md-line-height) shrink-0 items-center";

const TONE: Record<BulletTone, string> = {
  neutral: "text-neutral",
  brand: "text-brand-contrast",
  critical: "text-(color:--palette-red-800)",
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
            <span className="size-(--divider-dot-size) rounded-full bg-current" />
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
