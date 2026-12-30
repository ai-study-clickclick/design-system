// 연관 화면 앞의 꺾은선(ㄴ). 왼쪽 메뉴와 화면 목록이 함께 쓴다
export default function BranchLine({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`ml-8 block h-10 w-8 shrink-0 rounded-bl-xs border-b border-l border-current text-neutral-subtle ${className}`} />;
}
