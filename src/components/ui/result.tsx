import { Check } from "lucide-react";
import { cn } from "./cn";

// Result: 결과 · 상태 화면 가운데 묶음(완료 · 비어 있음 · 실패 · 이용 불가). 9차 미팅에서 MVP에 넣음
// 상태별 장면은 docs/PATTERNS.md "화면 성격별 상태 장면", 문구는 docs/WRITING.md를 따른다
// 연한 원 56(진한 표시 28) → 제목 title-lg → 설명 body-md fg.neutral-muted → 버튼(선택). 모두 가운데 정렬
// tone positive(완료): 연한 브랜드 원 + 브랜드 체크 · critical(실패): 연한 빨간 원 + 빨간 느낌표 · neutral(비어 있음 · 안내): 연한 회색 원 + 회색 느낌표
// 나타날 때 원이 커지고 표시가 조금 늦게 튀어나온다(globals.css "Result 등장", 동작 줄이기면 끈다)
// 화면에 둘 때는 한가운데보다 살짝 위에 둔다(감싸는 영역 아래에 --result-screen-lift 여백, 하단 고정 버튼이 없는 화면은 --result-screen-lift-no-button)
export type ResultProps = Omit<React.ComponentProps<"div">, "title"> & {
  tone?: "positive" | "critical" | "neutral";
  /** 기본 표시(체크 · 느낌표) 대신 쓸 아이콘 */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 결과 아래 버튼(상태 화면은 Button outline md, docs/PATTERNS.md) */
  action?: React.ReactNode;
};

const circleClass = {
  positive: "bg-brand-weak text-brand",
  critical: "bg-critical-weak text-critical",
  neutral: "bg-neutral-weak text-neutral-subtle",
};

// 원 안의 느낌표. Lucide CircleAlert의 안쪽 표시(세로 줄 + 점)를 원 없이 쓴 것이고, 원은 Result가 배경으로 그린다
function Exclamation() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden>
      <path d="M12 5v9" />
      <path d="M12 19h.01" />
    </svg>
  );
}

export function Result({ tone = "positive", icon, title, description, action, className, ...props }: ResultProps) {
  return (
    <div data-slot="result" className={cn("flex flex-col items-center text-center", className)} {...props}>
      <span
        aria-hidden
        data-slot="result-icon"
        className={cn(
          "mb-(--result-icon-gap) flex size-(--result-icon-circle-size) items-center justify-center rounded-full [&_svg]:size-(--result-icon-size)",
          circleClass[tone],
        )}
      >
        {icon ?? (tone === "positive" ? <Check strokeWidth={3} /> : <Exclamation />)}
      </span>
      <p className="text-title-lg text-neutral">{title}</p>
      {description && <p className="mt-(--result-text-gap) text-body-md whitespace-pre-line text-neutral-muted">{description}</p>}
      {action && <div className="mt-(--result-action-gap) flex justify-center gap-8">{action}</div>}
    </div>
  );
}
