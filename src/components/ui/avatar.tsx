"use client";

import { Avatar as AvatarPrimitive } from "radix-ui";
import { User } from "lucide-react";
import { cn } from "./cn";

// Avatar: 사람 · 가게를 나타내는 동그란 사진. size md 48(기본) · sm 40(목록 줄 앞)
// 사진이 없거나 못 불러오면 이름 첫 글자 + 이름으로 정한 색(DESIGN.md Avatar). 이름도 글자도 없으면 기본 아이콘
const TONES = [
  "bg-brand-tint text-brand-contrast",
  "bg-informative-tint text-informative-contrast",
  "bg-positive-tint text-positive-contrast",
  "bg-warning-tint text-warning-contrast",
  "bg-critical-tint text-critical-contrast",
];

// 같은 이름은 늘 같은 색
function toneOf(name: string) {
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  return TONES[sum % TONES.length];
}

export type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> & {
  src?: string;
  alt?: string;
  /** 사람 · 가게 이름. 사진이 없을 때 첫 글자와 색을 정한다 */
  name?: string;
  /** 이름 첫 글자 대신 보여 줄 것. 글자만 주면 그 글자로 색을 정한다 */
  fallback?: React.ReactNode;
  size?: "sm" | "md";
};

export function Avatar({ src, alt = "", name, fallback, size = "md", className, ...props }: AvatarProps) {
  const letter = fallback ?? name?.trim().slice(0, 1);
  const toneKey = name?.trim() || (typeof fallback === "string" ? fallback : "");
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex shrink-0 overflow-hidden rounded-full bg-neutral-weak", size === "md" ? "size-(--avatar-size)" : "size-(--avatar-sm-size)", className)}
      {...props}
    >
      {src && <AvatarPrimitive.Image src={src} alt={alt} className="size-full object-cover" />}
      <AvatarPrimitive.Fallback className={cn("flex size-full items-center justify-center text-label-md", letter && toneKey ? toneOf(toneKey) : "text-neutral-muted")}>
        {letter || <User aria-hidden className="size-24" />}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
