"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

// 크기 · 굵기 · 색 · 검색을 고르는 영역. 아이콘은 서버에서 한 번 그리고, 여기서는 CSS 변수만 바꾼다(아이콘 1,500개를 다시 그리지 않기 위해)
const sizes = ["16", "20", "24", "32", "48"].map((v) => ({ value: v, label: v }));
const strokes = ["1", "1.5", "2", "2.5", "3"].map((v) => ({ value: v, label: v }));
const colors = [
  { value: "neutral", label: "neutral" },
  { value: "neutral-muted", label: "muted" },
  { value: "brand", label: "brand" },
  { value: "critical", label: "critical" },
  { value: "positive", label: "positive" },
  { value: "informative", label: "informative" },
];
const views = [
  { value: "both", label: "선 + 채움" },
  { value: "line", label: "선만" },
  { value: "solid", label: "채움만" },
];

export default function IconBrowser({ children }: { children: React.ReactNode }) {
  const [size, setSize] = useState("24");
  const [stroke, setStroke] = useState("2");
  const [color, setColor] = useState("neutral");
  const [view, setView] = useState("both");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase().replace(/["\\]/g, "");

  // 검색은 각 칸의 data-icon(영어 이름 · 쓰임)을 CSS로 걸러 보여 준다
  const css = [
    `.icon-browser [data-kind] svg{width:${size}px;height:${size}px;color:var(--fg-${color})}`,
    `.icon-browser [stroke-width]{stroke-width:${stroke}}`,
    view === "line" ? `.icon-browser [data-kind="solid"]{display:none}` : "",
    view === "solid" ? `.icon-browser [data-kind="line"]{display:none}.icon-browser li[data-solid="0"]{display:none}` : "",
    q ? `.icon-browser li[data-icon]:not([data-icon*="${q}"]){display:none}` : "",
  ].join("");

  return (
    <div>
      <div className="sticky top-56 z-10 -mx-8 flex flex-wrap items-center gap-x-16 gap-y-8 rounded-md bg-layer-default px-8 py-12">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="이름 · 쓰임 검색 (예: wallet, 지갑)"
          aria-label="아이콘 검색"
          className="h-36 w-[220px] rounded-sm border border-neutral-weak bg-layer-default px-12 text-body-md placeholder:text-placeholder"
        />
        <Control label="보기"><SegmentedControl size="sm" aria-label="보기" options={views} value={view} onValueChange={setView} /></Control>
        <Control label="크기"><SegmentedControl size="sm" aria-label="크기" options={sizes} value={size} onValueChange={setSize} /></Control>
        <Control label="굵기"><SegmentedControl size="sm" aria-label="굵기" options={strokes} value={stroke} onValueChange={setStroke} /></Control>
        <Control label="색">
          <select
            value={color}
            onChange={(e) => setColor(e.target.value)}
            aria-label="색"
            className="h-36 rounded-sm border border-neutral-weak bg-layer-default px-8 text-body-md"
          >
            {colors.map((c) => (
              <option key={c.value} value={c.value}>{`fg.${c.value}`}</option>
            ))}
          </select>
        </Control>
      </div>
      <style>{css}</style>
      <div className="icon-browser mt-16">
        {children}
      </div>
    </div>
  );
}

function Control({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-8">
      <span className="text-label-sm text-neutral-muted">{label}</span>
      {children}
    </div>
  );
}
