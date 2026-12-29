import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/components/ui/cn";
import logo from "./name-logo.module.css";

// NameLogo(이 화면 안에서만): 은행 로고 · 사람 사진 자리. 이름 첫 글자 + 이름으로 정한 색. 실제 로고 이미지가 생기면 바꾼다
// size sm 40(목록 줄 앞) · xs 24(입력칸 · Chip 안). Avatar에 24가 없어 xs는 여기서 그린다
// v9(v0.9부터): 연한 색 대신 진한 배경 + 흰 글자. 실제 은행 로고가 대부분 그렇다. 색은 로고 이미지를 흉내 낸 임시 값이다(name-logo.module.css)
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

// 은행마다 로고 색이 정해져 있는 것처럼 보이게 이름과 색을 짝지었다. 나란한 카드끼리 색이 겹치지 않는다
const LOGO_COLORS: Record<string, string> = {
  모아은행: logo.c0,
  딸깍은행: logo.c1,
  새봄은행: logo.c2,
  바다은행: logo.c3,
  한결은행: logo.c4,
  도토리은행: logo.c5,
  별빛은행: logo.c6,
  솔숲은행: logo.c0,
  다온은행: logo.c1,
  하늬은행: logo.c5,
  너른은행: logo.c2,
  은하저축은행: logo.c3,
};

export function NameLogo({ name, size = "sm", v9 = false }: { name: string; size?: "sm" | "xs"; v9?: boolean }) {
  const letter = name.slice(0, 1);
  const tone = v9 ? cn(logo.logo, LOGO_COLORS[name] ?? logo.c1) : toneOf(name);
  if (size === "xs") {
    return (
      <span aria-hidden className={cn("flex size-24 shrink-0 items-center justify-center rounded-full text-label-sm", tone)}>
        {letter}
      </span>
    );
  }
  return (
    <Avatar
      size="sm"
      aria-hidden
      fallback={<span className={cn("flex size-full items-center justify-center text-label-md", tone)}>{letter}</span>}
    />
  );
}
