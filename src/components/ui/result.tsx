import { AlertCircle, Check, Info } from "lucide-react";
import { cn } from "./cn";

// Result: 결과 · 상태 화면 가운데 묶음(완료 · 비어 있음 · 실패 · 이용 불가). MVP 19개 밖 임시 추가
// 상태별 장면은 docs/PATTERNS.md "화면 성격별 상태 장면", 문구는 docs/WRITING.md를 따른다
// 아이콘 원 64(연한 면 + 진한 아이콘 32) → 제목 title-md → 설명 body-md fg.neutral-subtle → 버튼(선택). 모두 가운데 정렬
// tone positive(완료) · critical(실패) · neutral(비어 있음 · 안내). icon을 주면 기본 아이콘 대신 쓴다
export type ResultProps = Omit<React.ComponentProps<"div">, "title"> & {
  tone?: "positive" | "critical" | "neutral";
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 결과 아래 버튼(상태 화면은 Button outline md, docs/PATTERNS.md) */
  action?: React.ReactNode;
};

const toneClass = {
  positive: "bg-positive-weak text-positive",
  critical: "bg-critical-weak text-critical",
  neutral: "bg-neutral-weak text-neutral-subtle",
};
const defaultIcon = { positive: Check, critical: AlertCircle, neutral: Info };

export function Result({ tone = "positive", icon, title, description, action, className, ...props }: ResultProps) {
  const Icon = defaultIcon[tone];
  return (
    <div data-slot="result" className={cn("flex flex-col items-center text-center", className)} {...props}>
      <span
        aria-hidden
        className={cn(
          "mb-(--result-icon-gap) flex size-(--result-icon-circle-size) items-center justify-center rounded-full [&_svg]:size-(--result-icon-size)",
          toneClass[tone],
        )}
      >
        {icon ?? <Icon strokeWidth={2.5} />}
      </span>
      <p className="text-title-md text-neutral">{title}</p>
      {description && <p className="mt-(--result-text-gap) text-body-md whitespace-pre-line text-neutral-subtle">{description}</p>}
      {action && <div className="mt-(--result-action-gap) flex justify-center gap-8">{action}</div>}
    </div>
  );
}
