"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/components/ui/cn";

// 헤더 묶음: TopBar + 바로 아래 Tabs를 함께 위에 붙인다. 컴포넌트가 아니라 배치 패턴이다(bottom-fixed.tsx와 같은 자리)
// 아래로 스크롤하면 TopBar는 위로 사라지고 Tabs만 남는다. 위로 조금이라도 올리면 TopBar가 다시 나온다
// Tabs가 없는 화면은 쓰지 않는다. TopBar 혼자서도 늘 위에 붙어 있다(top-bar.tsx의 sticky)
//   <ScrollHeader topBar={<TopBar … />}><Tabs …/></ScrollHeader>
export function ScrollHeader({ topBar, children, className }: { topBar: React.ReactNode; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // 가장 가까운 스크롤 영역(프로토타입 틀 안이면 틀의 기기 화면, 휴대폰이면 창)
    let parent: HTMLElement | null = el.parentElement;
    while (parent && !/(auto|scroll)/.test(getComputedStyle(parent).overflowY)) parent = parent.parentElement;
    const target: HTMLElement | Window = parent ?? window;
    const read = () => (target instanceof Window ? target.scrollY : target.scrollTop);
    let last = read();
    const onScroll = () => {
      const now = read();
      if (Math.abs(now - last) < 4) return;
      setHidden(now > last && now > 44);
      last = now;
    };
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={ref}
      data-hidden={hidden || undefined}
      className={cn(
        "sticky z-20 bg-layer-default motion-safe:transition-[top] motion-safe:duration-(--duration-d4) motion-safe:ease-(--timing-function-enter)",
        hidden ? "-top-(--top-bar-height)" : "top-0",
        "[&_[data-slot=top-bar]]:static",
        className,
      )}
    >
      {topBar}
      {children}
    </div>
  );
}
