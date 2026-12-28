import { BottomSheet } from "@/components/ui/bottom-sheet";
import { cn } from "@/components/ui/cn";
import { NameLogo } from "./name-logo";

// BankSheet(이 화면 안에서만, 임시): 은행을 줄 목록 대신 카드로 고르는 시트
// layout top: 로고 위 · 이름 아래 3열 / side: 로고 왼쪽 · 이름 오른쪽 2열. 둘 중 하나로 정해지면 나머지는 지운다
export type BankLayout = "top" | "side";

export function BankSheet({
  open,
  onOpenChange,
  banks,
  value,
  onSelect,
  layout,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  banks: string[];
  value?: string;
  onSelect: (bank: string) => void;
  layout: BankLayout;
}) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} title="은행">
      <div role="group" aria-label="은행" className={cn("grid gap-8", layout === "top" ? "grid-cols-3" : "grid-cols-2")}>
        {banks.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === value}
            onClick={() => onSelect(name)}
            className={cn(
              "flex items-center rounded-md border bg-layer-default text-label-md text-neutral active:bg-layer-default-pressed",
              layout === "top" ? "flex-col gap-8 px-4 py-16" : "gap-12 p-12 text-left",
              name === value ? "border-brand-solid ring-1 ring-brand-solid ring-inset" : "border-neutral-weak",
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
