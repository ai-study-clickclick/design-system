"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { createContext, useContext, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  Lock,
  Plus,
  RotateCcw,
} from "lucide-react";
import { PortalContainerProvider } from "@/components/ui/portal-container";
import { AppViewExit, enterAppView, useAppView } from "./app-view";

// 프로토타입 화면 틀. 모든 프로토타입 화면은 이 틀로 감싼다
// 위 막대: 상태 장면 · 버전 · 기기 화면(없음 · 상태 바 · Chrome) · 기기 크기(Chrome 개발자 도구처럼 기기 고르기 · 폭 × 높이 · 기준 크기로)
// 화면 이동은 사이트 왼쪽 메뉴에서 한다
// 앱 콘텐츠 폭은 기준 375px, 최대 540px(`DESIGN.md` "Layout")라서, 540px보다 넓은 기기에서는 콘텐츠가 가운데에 놓인다
// 기기 크기는 CSS 픽셀(브라우저가 쓰는 크기) 기준이다
// 휴대폰(768px 미만)에서는 기기 크기 조절 · 기기 화면 없이 화면 폭을 다 쓴다. 위 막대는 한 줄(버전 · 상태 장면 · 전체보기)이고, "전체보기"를 누르면 앱 화면만 꽉 찬다(app-view.tsx)
// PC에서는 앱 화면 영역에 transform을 걸어, 화면에 고정되는 요소(하단 고정 버튼 · Toast의 fixed)가 브라우저 창이 아니라 앱 화면 기준으로 붙게 한다
// Modal · BottomSheet는 PortalContainerProvider로 앱 화면 영역 안에 붙여 기기 화면 안에 뜨게 한다
// 상태 장면(docs/PATTERNS.md "화면 성격별 상태 장면")은 한 화면 안에서 위 막대의 "상태 장면"으로 바꿔 본다
//   <ScreenFrame states={["정상", "기다림"]}>{(state) => ...}</ScreenFrame>. states가 없으면 children을 그대로 그린다
// 버전: 고치기 전 화면과 비교하려면 versions로 넘긴다. 마지막 버전을 먼저 보여 준다
//   <ScreenFrame versions={[{ name: "v0.1", states, render }, { name: "v0.2", states, render }]} />
type Size = { w: number; h: number };

const BASE: Size = { w: 375, h: 812 };
const LIMIT = { minW: 320, maxW: 540, minH: 480, maxH: 960 };

const DEVICES: { name: string; size: Size }[] = [
  { name: "iPhone SE (1세대)", size: { w: 320, h: 568 } },
  { name: "iPhone SE (2 · 3세대)", size: { w: 375, h: 667 } },
  { name: "iPhone 13 mini · 기준", size: BASE },
  { name: "iPhone 16", size: { w: 393, h: 852 } },
  { name: "iPhone 16 Pro", size: { w: 402, h: 874 } },
  { name: "iPhone 16 Pro Max", size: { w: 440, h: 956 } },
  { name: "Galaxy S24", size: { w: 360, h: 780 } },
  { name: "Galaxy Z Fold 5 (접었을 때)", size: { w: 344, h: 882 } },
  { name: "Surface Duo", size: { w: 540, h: 720 } },
];

const RESPONSIVE = "반응형";

// 기기 화면: 앱 화면 위아래에 기기 · 브라우저가 차지하는 자리. 높이는 iPhone 기준 근삿값(사이트 틀이라 토큰 예외)
const CHROMES = {
  none: { label: "Default", top: 0, bottom: 0, safeBottom: 0 },
  status: { label: "Status", top: 50, bottom: 0, safeBottom: 34 },
  browser: { label: "Browser", top: 50 + 52, bottom: 50 + 34, safeBottom: 0 },
} as const;
type Chrome = keyof typeof CHROMES;

const clamp = ({ w, h }: Size): Size => ({
  w: Math.round(Math.min(LIMIT.maxW, Math.max(LIMIT.minW, w))),
  h: Math.round(Math.min(LIMIT.maxH, Math.max(LIMIT.minH, h))),
});

const deviceOf = (size: Size) => DEVICES.find((d) => d.size.w === size.w && d.size.h === size.h)?.name ?? RESPONSIVE;

// author · createdAt: 위 막대에 작게 보이는 만든 사람 · 만든 일시(예: "Claude · 요청 1nah", "26.12.04 14:50")
export type ScreenVersion = {
  name: string;
  states?: readonly string[];
  render: (state: string) => React.ReactNode;
  author?: string;
  createdAt?: string;
};

type ScreenFrameProps =
  | { versions?: undefined; states?: undefined; children: React.ReactNode }
  | { versions?: undefined; states: readonly string[]; children: (state: string) => React.ReactNode }
  | { versions: readonly ScreenVersion[]; states?: undefined; children?: undefined };

/** true로 감싸면 첫 버전만 보이고 버전 고르기가 없다(비교 페이지) */
export const FirstVersionOnlyContext = createContext(false);

export default function ScreenFrame(props: ScreenFrameProps) {
  const firstOnly = useContext(FirstVersionOnlyContext);
  const appView = useAppView();
  const versions: readonly ScreenVersion[] =
    (firstOnly ? props.versions?.slice(0, 1) : props.versions) ??
    [
      {
        name: "",
        states: props.states,
        render: (state) => (typeof props.children === "function" ? props.children(state) : props.children),
      },
    ];
  const [versionName, setVersionName] = useState(versions[versions.length - 1].name);
  const version = versions.find((v) => v.name === versionName) ?? versions[versions.length - 1];
  const states = version.states;
  const [stateChoice, setState] = useState(states?.[0] ?? "");
  const state = states && !states.includes(stateChoice) ? states[0] : stateChoice;

  const [size, setSize] = useState<Size>(BASE);
  const [chrome, setChrome] = useState<Chrome>("none");
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);
  const drag = useRef<{ x: number; y: number; size: Size; axis: "w" | "h" | "both" } | null>(null);
  const device = deviceOf(size);
  const c = CHROMES[chrome];

  function startDrag(axis: "w" | "h" | "both") {
    return (e: React.PointerEvent<HTMLDivElement>) => {
      drag.current = { x: e.clientX, y: e.clientY, size, axis };
      e.currentTarget.setPointerCapture(e.pointerId);
    };
  }

  function onDrag(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    // 틀이 가로 가운데 정렬이라 가로는 끈 거리의 2배, 세로는 끈 거리만큼 바뀐다
    setSize(
      clamp({
        w: d.axis === "h" ? d.size.w : d.size.w + (e.clientX - d.x) * 2,
        h: d.axis === "w" ? d.size.h : d.size.h + (e.clientY - d.y),
      }),
    );
  }

  function onKey(axis: "w" | "h") {
    return (e: React.KeyboardEvent<HTMLDivElement>) => {
      const step = e.shiftKey ? 10 : 1;
      const keys = axis === "w" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
      const i = keys.indexOf(e.key);
      if (i === -1) return;
      e.preventDefault();
      const delta = i === 0 ? -step : step;
      setSize((s) => clamp({ ...s, [axis]: s[axis] + delta }));
    };
  }

  const handle = "absolute hidden touch-none items-center justify-center md:flex";
  const grip = "rounded-full bg-neutral-weak-pressed group-hover:bg-neutral-solid";

  return (
    <div className="-mx-16 md:mx-0 md:py-24">
      {!appView && <Toolbar
        size={size}
        device={device}
        onSize={(s) => setSize(clamp(s))}
        states={states}
        state={state}
        onState={setState}
        versions={versions.length > 1 ? versions.map((v) => v.name) : undefined}
        version={version.name}
        onVersion={setVersionName}
        chrome={chrome}
        onChrome={setChrome}
        meta={[version.author, version.createdAt].filter(Boolean).join(" · ") || undefined}
      />}
      {appView && <AppViewExit />}

      <div className="md:mt-16 md:overflow-x-auto md:pb-32">
        <div
          className="relative mx-auto w-full md:w-[var(--frame-w)]"
          style={{ "--frame-w": `${size.w}px` } as React.CSSProperties}
        >
          <div
            className={`flex ${appView ? "min-h-dvh" : "min-h-[calc(100dvh-138px)]"} flex-col bg-layer-default has-[[data-slot=top-bar][data-tone=basement]]:bg-layer-basement md:h-[var(--frame-h)] md:min-h-0 md:overflow-hidden md:rounded-lg md:border md:border-neutral-weak`}
            style={{ "--frame-h": `${size.h}px` } as React.CSSProperties}
          >
            {chrome !== "none" && <StatusBar />}
            {chrome === "browser" && <BrowserAddressBar />}

            {/* 앱 화면 영역. 기기 화면이 차지한 만큼 높이가 줄어든다 */}
            <div
              ref={setPortal}
              data-app-viewport
              // 휴대폰에서는 실제 기기의 안전 영역 · 화면 높이(globals.css)를 그대로 쓴다
              className="relative flex flex-1 flex-col md:min-h-0 md:transform-gpu md:[--app-viewport-height:var(--frame-viewport-height)] md:[--safe-area-bottom:var(--frame-safe-bottom)]"
              style={
                {
                  "--frame-safe-bottom": `${c.safeBottom}px`,
                  "--frame-viewport-height": `${size.h - c.top - c.bottom}px`,
                } as React.CSSProperties
              }
            >
              <div className="flex flex-1 flex-col md:min-h-0 md:overflow-y-auto">
                {/* 화면 높이를 채우는 세로 틀. 상태 화면(Result)을 본문 가운데에 둘 때 flex-1로 남은 높이를 쓴다 */}
                <div className="mx-auto flex w-full max-w-screen-max flex-1 flex-col">
                  <PortalContainerProvider value={portal}>{version.render(state)}</PortalContainerProvider>
                </div>
              </div>
              {chrome === "status" && <HomeIndicator className="absolute inset-x-0 bottom-0 z-[60]" />}
            </div>

            {chrome === "browser" && <BrowserToolbar />}
          </div>

          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="화면 폭 조절"
            aria-valuemin={LIMIT.minW}
            aria-valuemax={LIMIT.maxW}
            aria-valuenow={size.w}
            tabIndex={0}
            onPointerDown={startDrag("w")}
            onPointerMove={onDrag}
            onPointerUp={() => (drag.current = null)}
            onKeyDown={onKey("w")}
            className={`group top-0 -right-24 h-full w-24 cursor-ew-resize ${handle}`}
          >
            <span className={`h-48 w-4 ${grip}`} />
          </div>
          <div
            role="separator"
            aria-orientation="horizontal"
            aria-label="화면 높이 조절"
            aria-valuemin={LIMIT.minH}
            aria-valuemax={LIMIT.maxH}
            aria-valuenow={size.h}
            tabIndex={0}
            onPointerDown={startDrag("h")}
            onPointerMove={onDrag}
            onPointerUp={() => (drag.current = null)}
            onKeyDown={onKey("h")}
            className={`group -bottom-24 left-0 h-24 w-full cursor-ns-resize ${handle}`}
          >
            <span className={`h-4 w-48 ${grip}`} />
          </div>
          <div
            aria-hidden
            onPointerDown={startDrag("both")}
            onPointerMove={onDrag}
            onPointerUp={() => (drag.current = null)}
            className={`group -right-24 -bottom-24 size-24 cursor-nwse-resize ${handle}`}
          >
            <span className={`size-8 ${grip}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

// 기기 화면 그림. 앱 화면이 아니라 미리보기용이라 토큰 예외(사이트 틀)
function StatusBar() {
  // iPhone 13 mini(375 × 812) 기준: 상태 바 50pt, 시간은 왼쪽 귀 가운데, 셀룰러 · Wi-Fi · 배터리는 오른쪽 귀 가운데
  // 바탕색은 틀을 따른다. Top bar가 회색(tone="basement")이면 틀 바탕도 회색이라 상태 바까지 같은 색이 된다
  return (
    <div aria-hidden className="hidden h-[50px] shrink-0 items-center justify-between pt-[4px] pr-[26px] pl-[38px] text-neutral md:flex">
      <span className="w-[54px] text-center text-[17px] leading-none font-semibold tracking-[-0.4px] tabular-nums">9:41</span>
      <span className="flex items-center gap-[6px]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="7.5" width="3" height="4.5" rx="0.8" />
          <rect x="5" y="5" width="3" height="7" rx="0.8" />
          <rect x="10" y="2.5" width="3" height="9.5" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.1-1.2C13.2 1.7 10.7.7 8 .7S2.8 1.7.9 3.5L2 4.7c1.6-1.5 3.7-2.4 6-2.4Z" />
          <path d="M8 5.6c1.4 0 2.7.5 3.7 1.4l1.1-1.2C11.5 4.7 9.8 4 8 4s-3.5.7-4.8 1.8L4.3 7C5.3 6.1 6.6 5.6 8 5.6Z" />
          <path d="M8 8.9c.6 0 1.1.2 1.5.6L8 11.2 6.5 9.5c.4-.4.9-.6 1.5-.6Z" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" strokeOpacity="0.35" />
          <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
          <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

function HomeIndicator({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none hidden h-[34px] items-end justify-center pb-[8px] md:flex ${className}`}>
      <span className="h-[5px] w-[134px] rounded-full bg-neutral-solid" />
    </div>
  );
}

function BrowserAddressBar() {
  return (
    <div aria-hidden className="hidden h-[52px] shrink-0 items-center bg-neutral-weak px-[12px] md:flex">
      <div className="flex h-[38px] flex-1 items-center gap-[6px] rounded-full bg-layer-default px-[14px] text-[14px] text-neutral-muted">
        <Lock size={13} />
        <span className="truncate">clickclick-design-system.vercel.app</span>
      </div>
    </div>
  );
}

function BrowserToolbar() {
  return (
    <div aria-hidden className="hidden shrink-0 flex-col bg-neutral-weak text-neutral-muted md:flex">
      <div className="flex h-[50px] items-center justify-around">
        <ChevronLeft size={22} />
        <ChevronRight size={22} />
        <Plus size={22} />
        <span className="flex size-[22px] items-center justify-center rounded-[5px] border-2 border-current text-[11px] font-bold">2</span>
        <Ellipsis size={22} />
      </div>
      <HomeIndicator />
    </div>
  );
}

// 상태 장면 이름은 화면 파일에서 한국어로 정하고, 위 막대에는 영어로 보인다
const STATE_LABELS: Record<string, string> = {
  정상: "Normal",
  기다림: "Loading",
  "비어 있음": "Empty",
  실패: "Error",
  "이용 불가": "Unavailable",
  완료: "Done",
};

// 위 막대. 왼쪽: 버전 · 상태 장면 · 기기 화면(세그먼트, 좁아지면 이 셋이 한 줄로 남고 오른쪽이 아래로 내려감), 오른쪽(PC): 기기 · 폭 × 높이 · 기준 크기로
function Toolbar({
  size,
  device,
  onSize,
  states,
  state,
  onState,
  versions,
  version,
  onVersion,
  chrome,
  onChrome,
  meta,
}: {
  size: Size;
  device: string;
  onSize: (s: Size) => void;
  states?: readonly string[];
  state: string;
  onState: (state: string) => void;
  versions?: string[];
  version: string;
  onVersion: (version: string) => void;
  chrome: Chrome;
  onChrome: (chrome: Chrome) => void;
  meta?: string;
}) {
  return (
    <div data-toolbar className="flex flex-wrap items-center justify-between gap-8 border-b border-neutral-weak px-16 py-8 md:rounded-lg md:border md:p-12">
      <div className="flex min-w-0 flex-1 items-center gap-8 md:flex-initial md:flex-wrap">
        {versions && (
          <SelectBox
            label="버전"
            value={version}
            onChange={onVersion}
            options={[...versions].reverse().map((name) => ({ value: name, label: name }))}
          />
        )}
        {states && states.length > 1 && (
          <SelectBox
            label="상태 장면"
            className="md:hidden"
            value={state}
            onChange={onState}
            options={states.map((name) => ({ value: name, label: STATE_LABELS[name] ?? name }))}
          />
        )}
        {states && states.length > 1 && (
          <SegmentedControl
            size="sm"
            aria-label="상태 장면"
            className="hidden md:inline-flex"
            value={state}
            onValueChange={onState}
            options={states.map((name) => ({ value: name, label: STATE_LABELS[name] ?? name }))}
          />
        )}
        <SegmentedControl
          size="sm"
          aria-label="기기 화면"
          className="hidden md:inline-flex"
          value={chrome}
          onValueChange={(v) => onChrome(v as Chrome)}
          options={(Object.keys(CHROMES) as Chrome[]).map((k) => ({ value: k, label: CHROMES[k].label }))}
        />
        {meta && <span className="hidden px-4 md:inline text-label-sm text-neutral-subtle">{meta}</span>}
        <Button size="xs" variant="secondary" onClick={enterAppView} className="ml-auto md:hidden">
          전체보기
        </Button>
      </div>
      {meta && <p className="w-full truncate text-label-sm text-neutral-subtle md:hidden">{meta}</p>}

      <div className="hidden items-center gap-8 md:flex">
        <SelectBox
          label="기기 크기"
          value={device}
          onChange={(name) => {
            const found = DEVICES.find((d) => d.name === name);
            if (found) onSize(found.size);
          }}
          options={[
            ...(device === RESPONSIVE ? [{ value: RESPONSIVE, label: RESPONSIVE }] : []),
            ...DEVICES.map((d) => ({ value: d.name, label: d.name })),
          ]}
        />
        <div className="flex h-32 items-center gap-4 text-label-md text-neutral-muted">
          <SizeInput label="폭" value={size.w} onCommit={(w) => onSize({ ...size, w })} />
          <span aria-hidden>×</span>
          <SizeInput label="높이" value={size.h} onCommit={(h) => onSize({ ...size, h })} />
        </div>
        <button
          type="button"
          aria-label="기준 크기(375 × 812)로"
          title="기준 크기(375 × 812)로"
          onClick={() => onSize(BASE)}
          className="flex size-32 items-center justify-center rounded-sm text-neutral-muted hover:bg-transparent-pressed hover:text-neutral"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}

// 고르기 칸(임시): 위 막대에서만 쓰는 테두리 있는 드롭다운. 디자인 시스템 Select에 이 모양이 없어 사이트에서만 쓴다
// 보이는 칸(높이 32 · 글자 14) 위에 투명한 select를 덮는다. select 글자를 16으로 두어 iPhone Safari가 눌렀을 때 화면을 확대하지 않고, 누르는 영역은 위아래로 44까지 넓힌다
function SelectBox({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}) {
  return (
    <label
      className={cn(
        "relative flex h-32 min-w-0 items-center rounded-sm border border-neutral-weak bg-layer-default pr-32 pl-12 text-label-md text-neutral hover:bg-layer-default-pressed has-focus-visible:outline-2",
        className,
      )}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden className="truncate">{options.find((o) => o.value === value)?.label ?? value}</span>
      <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-10 text-neutral-muted" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-x-0 -inset-y-6 w-full cursor-pointer appearance-none text-body-lg opacity-0"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

// 숫자를 바로 고칠 수 있는 칸. Enter를 누르거나 칸을 벗어나면 적용한다
function SizeInput({ label, value, onCommit }: { label: string; value: number; onCommit: (v: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    const n = Number(draft);
    if (draft !== null && Number.isFinite(n) && n > 0) onCommit(n);
    setDraft(null);
  };

  return (
    <input
      aria-label={label}
      inputMode="numeric"
      value={draft ?? String(value)}
      onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
      onBlur={commit}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      className="h-32 w-48 rounded-sm border border-neutral-weak bg-layer-default text-center text-label-md text-neutral tabular-nums"
    />
  );
}
