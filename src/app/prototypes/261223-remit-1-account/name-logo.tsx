import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/components/ui/cn";

// NameLogo(이 화면 안에서만): 은행 로고 · 사람 사진 자리. 이름 첫 글자 + 이름으로 정한 색. 실제 로고 이미지가 생기면 바꾼다
// size sm 40(목록 줄 앞) · xs 24(입력칸 · Chip 안). Avatar에 24가 없어 xs는 여기서 그린다
const TONES = [
  "bg-brand-tint text-brand-contrast",
  "bg-informative-tint text-informative-contrast",
  "bg-positive-tint text-positive-contrast",
  "bg-warning-tint text-warning-contrast",
  "bg-neutral-tint text-neutral-muted",
];

function toneOf(name: string) {
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  return TONES[sum % TONES.length];
}

export function NameLogo({ name, size = "sm" }: { name: string; size?: "sm" | "xs" }) {
  const letter = name.slice(0, 1);
  if (size === "xs") {
    return (
      <span aria-hidden className={cn("flex size-24 shrink-0 items-center justify-center rounded-full text-label-sm", toneOf(name))}>
        {letter}
      </span>
    );
  }
  return (
    <Avatar
      size="sm"
      aria-hidden
      fallback={<span className={cn("flex size-full items-center justify-center text-label-md", toneOf(name))}>{letter}</span>}
    />
  );
}
