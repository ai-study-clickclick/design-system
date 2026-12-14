import { cn } from "@/components/ui/cn";

// HighlightBox(임시, 이 화면 안에서만): 사용자가 꼭 알아야 하는 것 · 도움이 되는 것 · 알려야 하는 혜택을 배경 면으로 묶어 강조한다
// 한 화면에 1개만 쓴다. 배경 bg.neutral-weak · 라운드 radius.md · 여백 16 · 제목 label-base · 설명 body-md fg.neutral-muted
// DESIGN.md에 정해지면 src/components/ui로 옮겨 그 컴포넌트로 바꾼다(AGENTS.md "없는 UI는 묻고 임시로 만든다")
export function HighlightBox({
  title,
  description,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 rounded-md bg-neutral-weak p-16", className)}>
      <p className="text-label-base text-neutral">{title}</p>
      {description && <p className="text-body-md text-neutral-muted">{description}</p>}
    </div>
  );
}
