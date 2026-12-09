"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Switch } from "@/components/ui/switch";

// 조정 영역 하나(프로토타입 위 막대처럼): 검색 · 솔리드만 · 크기 · 굵기 · 색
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

export default function IconBrowser({ total, solids, children }: { total: number; solids: number; children: React.ReactNode }) {
  const [size, setSize] = useState("24");
  const [stroke, setStroke] = useState("2");
  const [color, setColor] = useState("neutral");
  const [solidOnly, setSolidOnly] = useState(false);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase().replace(/["\\]/g, "");

  // 검색은 각 칸의 data-icon(영어 이름 · 쓰임)을 CSS로 걸러 보여 준다
  const css = [
    `.icon-browser [data-kind] svg{width:${size}px;height:${size}px;color:var(--fg-${color})}`,
    `.icon-browser [stroke-width]{stroke-width:${stroke}}`,
    solidOnly ? `.icon-browser li[data-solid="0"]{display:none}` : "",
    q ? `.icon-browser li[data-icon]:not([data-icon*="${q}"]){display:none}` : "",
  ].join("");

  return (
    <div>
      <div className="sticky top-56 z-20 bg-layer-default py-8">
        <div className="flex flex-wrap items-center gap-8 rounded-lg border border-neutral-weak p-8">
          <label className="flex h-32 w-[220px] items-center gap-6 rounded-sm border border-neutral-weak bg-layer-default px-10">
            <Search aria-hidden className="size-14 shrink-0 text-neutral-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="이름 · 쓰임 (wallet, 지갑)"
              aria-label="아이콘 검색"
              className="min-w-0 flex-1 bg-transparent text-label-sm text-neutral outline-none placeholder:text-placeholder"
            />
          </label>
          <Switch size="sm" label="솔리드 있는 것만" checked={solidOnly} onCheckedChange={setSolidOnly} className="px-4" />
          <span aria-hidden className="mx-4 h-20 w-px bg-neutral-weak" />
          <Field label="크기">
            <SegmentedControl size="sm" aria-label="크기" options={sizes} value={size} onValueChange={setSize} />
          </Field>
          <Field label="굵기">
            <SegmentedControl size="sm" aria-label="굵기" options={strokes} value={stroke} onValueChange={setStroke} />
          </Field>
          <Field label="색">
            <ColorMenu value={color} onChange={setColor} />
          </Field>
          <span className="ml-auto px-4 text-label-sm text-neutral-subtle">
            {total.toLocaleString()}개 · 솔리드 {solids}개
          </span>
        </div>
      </div>
      <style>{css}</style>
      <div className="icon-browser mt-16">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-6">
      <span className="pl-4 text-label-sm text-neutral-muted">{label}</span>
      {children}
    </div>
  );
}

// 사이트 위 메뉴의 메인 컬러 고르기와 같은 모양(견본 점 + 이름)
function ColorMenu({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const current = colors.find((c) => c.value === value) ?? colors[0];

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
        aria-label={`아이콘 색: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-32 w-[132px] items-center gap-8 rounded-sm border border-neutral-weak bg-layer-default pr-8 pl-10 text-label-sm text-neutral hover:bg-layer-default-pressed"
      >
        <span aria-hidden className="size-12 shrink-0 rounded-full" style={{ background: `var(--fg-${current.value})` }} />
        <span className="flex-1 text-left">{current.label}</span>
        <ChevronDown aria-hidden className={`size-14 text-neutral-subtle transition-transform duration-(--duration-d3) ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="아이콘 색"
          onKeyDown={onListKey}
          className="absolute inset-x-0 top-[calc(100%+6px)] z-30 rounded-md border border-neutral-weak bg-layer-floating p-4 shadow-s2"
        >
          {colors.map((c) => {
            const selected = c.value === value;
            return (
              <li key={c.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  title={`fg.${c.value}`}
                  onClick={() => {
                    onChange(c.value);
                    setOpen(false);
                  }}
                  className="flex h-32 w-full items-center gap-8 rounded-sm px-6 text-left text-label-sm text-neutral hover:bg-transparent-pressed focus-visible:bg-transparent-pressed focus-visible:outline-none"
                >
                  <span aria-hidden className="size-12 shrink-0 rounded-full" style={{ background: `var(--fg-${c.value})` }} />
                  <span className="flex-1">{c.label}</span>
                  {selected && <Check aria-hidden className="size-14 shrink-0 text-neutral" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
