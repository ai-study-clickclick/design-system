import { BottomSheet } from "@/components/ui/bottom-sheet";
import { cn } from "@/components/ui/cn";
import { NameLogo } from "./name-logo";

export type BankLayout = "top" | "side";

// BankSheet(임시): 은행을 줄 목록 대신 로고 카드로 고른다. Select의 시트는 줄 목록만 되어 이 화면 안에서만 쓴다
// layout top: 로고 위 · 이름 아래 3열(확정) / side: 로고 왼쪽 · 이름 오른쪽 2열(v0.3 비교용)
// v4(v0.4부터): 이름 한 단계 작게(label-sm) · 고른 카드 테두리는 검은색(입력칸 포커스와 같은 stroke.neutral-contrast)
// v6(v0.6부터): 카드 사이 8 → 12(DESIGN.md "형태별 간격"의 나란한 카드 사이)
export function BankSheet({
  open,
  onOpenChange,
  banks,
  value,
  onSelect,
  layout,
  v4 = false,
  v6 = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  banks: string[];
  value?: string;
  onSelect: (bank: string) => void;
  layout: BankLayout;
  v4?: boolean;
  v6?: boolean;
}) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} title="은행">
      <div role="group" aria-label="은행" className={cn("grid", v6 ? "gap-12" : "gap-8", layout === "top" ? "grid-cols-3" : "grid-cols-2")}>
        {banks.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === value}
            onClick={() => onSelect(name)}
            className={cn(
              "flex items-center rounded-md border bg-layer-default text-neutral active:bg-layer-default-pressed",
              v4 ? "text-label-sm" : "text-label-md",
              layout === "top" ? "flex-col gap-8 px-4 py-16" : "gap-12 p-12 text-left",
              name !== value ? "border-neutral-weak" : v4 ? "border-neutral-contrast ring-1 ring-neutral-contrast ring-inset" : "border-brand-solid ring-1 ring-brand-solid ring-inset",
            )}
          >
            <NameLogo name={name} />
            {name}
          </button>
        ))}
      </div>
    </BottomSheet>
  );
}
