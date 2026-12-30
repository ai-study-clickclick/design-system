"use client";

import { useEffect, useRef } from "react";

// 화면 미리보기: 실제 화면을 기준 크기(393 × 852)로 띄워 칸 폭에 맞게 줄인다. 그림 파일을 따로 만들지 않아 화면을 고치면 함께 바뀐다
const WIDTH = 393;
const HEIGHT = 852;

export default function ScreenPreview({ name }: { name: string }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (frame.current) frame.current.style.transform = `scale(${entry.contentRect.width / WIDTH})`;
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} aria-hidden className="relative w-full overflow-hidden rounded-lg border border-neutral-weak bg-layer-default after:absolute after:inset-0 group-hover:after:bg-transparent-pressed" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
      <iframe
        ref={frame}
        src={`/prototypes/${name}?app=1`}
        title=""
        loading="lazy"
        scrolling="no"
        tabIndex={-1}
        inert
        className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
        style={{ width: WIDTH, height: HEIGHT, transform: "scale(0.7)" }}
      />
    </div>
  );
}
