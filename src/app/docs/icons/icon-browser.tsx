"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Switch } from "@/components/ui/switch";

// 조정 영역 하나(프로토타입 위 막대처럼): 검색 · 카테고리 · 색 · 크기 · 굵기 (솔리드만은 목록 위 개수 옆)
// 아이콘은 서버에서 한 번 그리고, 여기서는 CSS만 바꾼다(아이콘 1,500개를 다시 그리지 않기 위해)
const sizes = ["16", "20", "24", "32", "48"].map((v) => ({ value: v, label: v }));
const strokes = ["1", "1.5", "2", "2.5", "3"].map((v) => ({ value: v, label: v }));
const colors = [
  { value: "neutral", label: "Neutral" },
  { value: "neutral-muted", label: "Muted" },
  { value: "brand", label: "Brand" },
  { value: "critical", label: "Critical" },
  { value: "positive", label: "Positive" },
  { value: "informative", label: "Informative" },
  { value: "warning", label: "Warning" },
];

type Option = { value: string; label: string; swatch?: string; count?: number };

export default function IconBrowser({
  total,
  solids,
  categories,
  children,
}: {
  total: number;
  solids: number;
  categories: Option[];
  children: React.ReactNode;
}) {
  const [size, setSize] = useState("24");
  const [stroke, setStroke] = useState("2");
  const [color, setColor] = useState("neutral");
  const [solidOnly, setSolidOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const list = useRef<HTMLDivElement>(null);
  const q = query.trim().toLowerCase().replace(/["\\]/g, "");

  // 검색은 각 칸의 data-icon(영어 이름 · 쓰임)을 CSS로 걸러 보여 준다
  const css = [
    `.icon-browser [data-kind] svg{width:${size}px;height:${size}px;color:var(--fg-${color})}`,
    `.icon-browser [stroke-width]{stroke-width:${stroke}}`,
    solidOnly ? `.icon-browser li[data-solid="0"]{display:none}` : "",
    q ? `.icon-browser li[data-icon]:not([data-icon*="${q}"]){display:none}` : "",
    cat !== "all" ? `.icon-browser section[data-cat]:not([data-cat="${cat}"]){display:none}` : "",
  ].join("");

  // 검색 · 솔리드만으로 다 숨은 카테고리는 제목까지 숨기고, 보이는 아이콘 수를 센다(같은 아이콘이 여러 카테고리에 있으면 한 번만)
  const [shown, setShown] = useState(total);
  useEffect(() => {
    const seen = new Set<string>();
    list.current?.querySelectorAll<HTMLElement>("section[data-cat]").forEach((sec) => {
      sec.hidden = false;
      const visible = [...sec.querySelectorAll<HTMLElement>("li[data-icon]")].filter((li) => li.offsetParent !== null);
      visible.forEach((li) => seen.add(li.title || li.dataset.icon || ""));
      sec.hidden = visible.length === 0;
    });
    setShown(seen.size);
  }, [css]);

  return (
    <div>
      <div className="sticky top-56 z-20 bg-layer-default py-8">
        <div className="flex flex-wrap items-center gap-8 rounded-lg border border-neutral-weak p-12">
          <SearchBox value={query} onChange={setQuery} />
          <Menu
            label="카테고리"
            width="w-[168px]"
            value={cat}
            onChange={setCat}
            options={[{ value: "all", label: "전체 카테고리" }, ...categories]}
          />
          <Menu
            label="아이콘 색"
            width="w-[132px]"
            value={color}
            onChange={setColor}
            options={colors.map((c) => ({ ...c, swatch: `var(--fg-${c.value})` }))}
          />
          <SegmentedControl size="sm" aria-label="크기" options={sizes} value={size} onValueChange={setSize} />
          <SegmentedControl size="sm" aria-label="굵기" options={strokes} value={stroke} onValueChange={setStroke} />
        </div>
      </div>
      <style>{css}</style>
      <div className="mt-16 flex items-center justify-between gap-8">
        <p className="text-label-sm text-neutral-subtle">
          {shown === total ? `${total.toLocaleString()}개` : `${shown.toLocaleString()}개 / 전체 ${total.toLocaleString()}개`} · 솔리드 {solids}개
        </p>
        <Switch size="sm" label="솔리드만" checked={solidOnly} onCheckedChange={setSolidOnly} />
      </div>
      <div ref={list} className="icon-browser mt-16">{children}</div>
    </div>
  );
}

// 검색 칸(임시): 막대 안에 들어가는 작은 검색 칸. 디자인 시스템 Input은 높이가 52 하나라 사이트에서만 쓴다
function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex h-32 min-w-[220px] flex-1 items-center gap-6 rounded-sm border border-neutral-weak bg-layer-default px-10">
      <Search aria-hidden className="size-14 shrink-0 text-neutral-subtle" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="이름 · 쓰임 (wallet, 지갑)"
        aria-label="아이콘 검색"
        className="min-w-0 flex-1 bg-transparent text-label-sm text-neutral outline-none placeholder:text-placeholder"
      />
    </label>
  );
}

// 고르기 메뉴(임시): 사이트 위 메뉴의 메인 컬러 고르기와 같은 모양(견본 점 + 이름). 디자인 시스템에 없어 사이트에서만 쓴다
function Menu({
  label,
  width,
  value,
  onChange,
  options,
}: {
  label: string;
  width: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    wrap.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onListKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("button")];
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
  };

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        className={`flex h-32 ${width} items-center gap-8 rounded-sm border border-neutral-weak bg-layer-default pr-8 pl-10 text-label-sm text-neutral hover:bg-layer-default-pressed`}
      >
        {current.swatch && <span aria-hidden className="size-12 shrink-0 rounded-full" style={{ background: current.swatch }} />}
        <span className="flex-1 truncate text-left">{current.label}</span>
        <ChevronDown aria-hidden className={`size-14 shrink-0 text-neutral-subtle transition-transform duration-(--duration-d3) ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          onKeyDown={onListKey}
          className="absolute top-[calc(100%+6px)] left-0 z-30 max-h-[360px] min-w-full overflow-y-auto rounded-md border border-neutral-weak bg-layer-floating p-4 shadow-s2"
        >
          {options.map((o) => {
            const selected = o.value === value;
            return (
              <li key={o.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className="flex h-32 w-full items-center gap-8 rounded-sm px-6 text-left text-label-sm whitespace-nowrap text-neutral hover:bg-transparent-pressed focus-visible:bg-transparent-pressed focus-visible:outline-none"
                >
                  {o.swatch && <span aria-hidden className="size-12 shrink-0 rounded-full" style={{ background: o.swatch }} />}
                  <span className="flex-1">{o.label}</span>
                  {o.count != null && <span className="text-neutral-subtle">{o.count}</span>}
                  <Check aria-hidden className={`size-14 shrink-0 text-neutral ${selected ? "" : "invisible"}`} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
