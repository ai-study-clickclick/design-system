import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/components/ui/cn";

// BankLogo(임시, 이 화면 안에서만): 은행 로고 자리. 실제 로고 대신 은행 이름 첫 글자를 색 있는 동그라미에 둔다
// 색은 은행 이름으로 정해(같은 은행은 늘 같은 색) Badge weak 톤 색을 쓴다. 실제 로고 이미지가 생기면 Avatar src로 바꾼다
const TONES = [
  "bg-brand-weak text-brand-contrast",
  "bg-informative-weak text-informative-contrast",
  "bg-positive-weak text-positive-contrast",
  "bg-warning-weak text-warning-contrast",
  "bg-critical-weak text-critical-contrast",
];

function toneOf(bank: string) {
  let sum = 0;
  for (const ch of bank) sum += ch.charCodeAt(0);
  return TONES[sum % TONES.length];
}

export function BankLogo({ bank, className }: { bank: string; className?: string }) {
  return (
    <Avatar
      size="sm"
      aria-label={bank}
      fallback={<span className={cn("flex size-full items-center justify-center text-label-md", toneOf(bank))}>{bank.slice(0, 1)}</span>}
      className={className}
    />
  );
}
