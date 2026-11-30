"use client";

import { Children, useEffect, useRef, useState } from "react";
import { cn } from "./cn";

// Carousel: 옆으로 넘기는 이미지 슬라이드(배너 · 상품 사진). MVP 19개 밖 임시 추가
// 손가락으로 넘기고 한 장씩 멈춘다(scroll-snap). 자동으로 넘기지 않는다(읽는 중에 바뀌지 않게)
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

  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <div data-slot="carousel" role="region" aria-roledescription="carousel" aria-label={label} className={cn("flex flex-col gap-(--carousel-gap)", className)} {...props}>
      <div className="relative">
        <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-(--carousel-rounded) [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
        <div className="flex justify-center gap-(--carousel-dot-gap)">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}번째 보기`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className={cn(
                "h-(--carousel-dot-size) rounded-full transition-[width,background-color] duration-(--duration-d3)",
                i === index ? "w-(--carousel-dot-active-width) bg-neutral-solid" : "w-(--carousel-dot-size) bg-(--carousel-dot-color)",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
