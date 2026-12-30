import { cn } from "@/components/ui/cn";

// PinDots(임시): 간편비밀번호를 몇 자리 눌렀는지 보여 주는 동그라미 6개. MVP 38개에 없어 이 화면 폴더에만 둔다
// 브리프 "새로 만든 컴포넌트"에 적었다. 디자인이 확정되면 시스템 관리자에게 추가를 요청해 그 컴포넌트로 바꾼다
// 동그라미 12 · 사이 16. 누른 자리 bg.brand-solid, 안 누른 자리 bg.neutral-weak-pressed
export function PinDots({ length = 6, filled }: { length?: number; filled: number }) {
  return (
    <div role="img" aria-label={`${length}자리 중 ${filled}자리 입력`} className="flex items-center justify-center gap-16">
      {Array.from({ length }, (_, i) => (
        <span key={i} aria-hidden className={cn("size-12 rounded-full", i < filled ? "bg-brand-solid" : "bg-neutral-weak-pressed")} />
      ))}
    </div>
  );
}
