import { cn } from "@/components/ui/cn";

// BulletInfo(임시, 공용 컴포넌트로 제안): 유의사항 · 조건 안내처럼 짧은 문장을 점 목록으로 보여 준다
// 점 3(Divider 점과 같은 토큰) · 점 왼쪽 4 · 점 ~ 글자 6 · 줄 사이 8 · 점은 첫 줄 높이 가운데
// 글자 14 · 400. 색은 놓인 배경에 따라 한 단계 다르다: 흰 배경 fg.neutral-muted(gray-800) · 회색 배경 gray-900(쓰임새 토큰이 없어 견본에서만 기본 색표를 쓴다)
// 강조 tone: 줄 전체(item.tone)나 문장 일부(BulletStrong). 굵기 600이고, 줄 전체를 강조하면 점도 같은 색이다
//   neutral 검정 fg.neutral(기본) · brand 주황 fg.brand-contrast(혜택 · 꼭 볼 값) · critical 빨강(돈을 잃는 등 매우 위험한 일에만)
//   빨강은 흰 배경 fg.critical · 회색 배경 fg.critical-contrast(연한 배경 위 700단계 글자는 대비가 모자람, DESIGN.md "Colors")
// children: 하위 내용. 앞 표시는 짧은 줄(6 × 1), 줄 사이 4
export type BulletTone = "neutral" | "brand" | "critical";
export type BulletInfoItem = { text: React.ReactNode; tone?: BulletTone; children?: React.ReactNode[] };

const MARK = "flex h-(--typography-body-md-line-height) shrink-0 items-center";

const TONE: Record<BulletTone, string> = {
  neutral: "text-neutral",
  brand: "text-brand-contrast",
  critical: "text-critical group-data-weak/bullet:text-critical-contrast",
};

export function BulletStrong({ tone = "neutral", children }: { tone?: BulletTone; children: React.ReactNode }) {
  return <strong className={cn("font-semibold", TONE[tone])}>{children}</strong>;
}

export function BulletInfo({ items, surface = "default", className }: { items: BulletInfoItem[]; surface?: "default" | "weak"; className?: string }) {
  return (
    <ul data-weak={surface === "weak" ? "" : undefined} className={cn("group/bullet flex flex-col gap-8 pl-4 text-body-md break-keep wrap-anywhere", surface === "weak" ? "text-(color:--palette-gray-900)" : "text-neutral-muted", className)}>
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
