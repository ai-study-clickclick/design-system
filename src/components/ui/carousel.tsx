"use client";

import { Children, useEffect, useRef, useState } from "react";
import { cn } from "./cn";
import { cssNumber, cssTime } from "./css-var";

// Carousel: 옆으로 넘기는 이미지 슬라이드(배너 · 상품 사진). 9차 미팅에서 MVP에 넣음
// 손가락으로 넘기고 한 장씩 멈춘다(scroll-snap). 마우스로 눌러 끌어도 넘어간다(PC 미리보기). 자동으로 넘기지 않는다(읽는 중에 바뀌지 않게)
// indicator dots: 아래 점(지금 장은 길게) · count: 오른쪽 아래 "1 / 3" 표시. 라운드 radius.lg(카드와 같음)
export type CarouselProps = Omit<React.ComponentProps<"div">, "children"> & {
  children: React.ReactNode;
  indicator?: "dots" | "count";
  /** 화면 읽기 프로그램이 읽는 이름(예: "이벤트 배너") */
  label: string;
};

export function Carousel({ children, indicator = "dots", label, className, ...props }: CarouselProps) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // 한 장으로 옮기는 움직임은 직접 그린다(브라우저마다 smooth 스크롤이 snap과 섞이면 엉뚱한 장에 멈춘다). d4 · enter 곡선과 비슷하게
  const animateTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const target = Math.min(Math.max(i, 0), slides.length - 1) * el.clientWidth;
    const from = el.scrollLeft;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.style.scrollSnapType = "none";
    const done = () => {
      el.scrollLeft = target;
      el.style.scrollSnapType = "";
    };
    if (reduce || from === target) return done();
    const start = performance.now();
    const duration = cssTime("--carousel-duration", 250);
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      el.scrollLeft = from + (target - from) * (1 - Math.pow(1 - t, 3));
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  };

  // 마우스 끌기: 끄는 동안은 snap을 끄고 따라 움직인 뒤, 놓으면 끈 방향으로 한 장 넘기거나 제자리로 돌아간다
  // 손가락(touch)은 브라우저 기본 스와이프를 그대로 쓴다
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.style.scrollSnapType = "none";
    track.current.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > cssNumber("--carousel-drag-slop", 4)) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = track.current;
    if (!d || !el) return;
    drag.current = null;
    const start = Math.round(d.left / el.clientWidth);
    const dx = e.clientX - d.x;
    const threshold = el.clientWidth * cssNumber("--carousel-swipe-threshold", 0.15);
    const next = dx < -threshold ? start + 1 : dx > threshold ? start - 1 : start;
    animateTo(next);
    // 끈 뒤에는 슬라이드 안 링크 · 버튼이 눌리지 않게 한다
    suppressClick.current = d.moved;
  };

  return (
    <div data-slot="carousel" role="region" aria-roledescription="carousel" aria-label={label} className={cn("flex flex-col gap-(--carousel-gap)", className)} {...props}>
      <div className="relative">
        <div
          ref={track}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDragStart={(e) => e.preventDefault()}
          // 키보드: 슬라이드 묶음에 머문 채 왼쪽 · 오른쪽 화살표로 넘긴다(점은 누르지 않는 표시라서)
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") animateTo(index + 1);
            else if (e.key === "ArrowLeft") animateTo(index - 1);
            else return;
            e.preventDefault();
          }}
          onClickCapture={(e) => {
            if (suppressClick.current) e.preventDefault();
            suppressClick.current = false;
          }}
          className="flex cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-(--carousel-rounded) select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, i) => (
            <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${slides.length}`} className="w-full shrink-0 snap-start">
              {slide}
            </div>
          ))}
        </div>
        {indicator === "count" && (
          <span className="absolute right-(--carousel-count-inset) bottom-(--carousel-count-inset) rounded-full bg-overlay px-8 py-2 text-label-sm text-static-white tabular-nums">
            {index + 1} / {slides.length}
          </span>
        )}
      </div>
      {indicator === "dots" && (
        // 점은 지금 몇 번째인지 보여 주는 표시만 한다(누르는 영역 24 × 24를 만들 수 없는 크기라 버튼으로 두지 않음). 넘기기는 밀기 · 끌기 · 화살표 키
        <div aria-hidden className="flex justify-center gap-(--carousel-dot-gap)">
          {slides.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-(--carousel-dot-size) shrink-0 rounded-full transition-[width,background-color] duration-(--duration-d3)",
                i === index ? "w-(--carousel-dot-active-width) bg-neutral-solid" : "w-(--carousel-dot-size) bg-(--carousel-dot-color)",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
