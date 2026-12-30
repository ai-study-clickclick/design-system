"use client";

// 브리프: briefs/261230-branch-search.md
// 화면 성격: 검색
// 상황: 없음
// 상태 장면: 정상 · 기다림 · 비어 있음(결과 없음) · 실패

import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { ChipGroup, ChipGroupItem } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Skeleton } from "@/components/ui/skeleton";
import { TextButton } from "@/components/ui/text-button";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "비어 있음", "실패"] as const;

type Branch = { name: string; address: string; meters: number; open: boolean; services: string[] };

const SERVICES = ["통장 만들기", "대출 상담", "환전"];

const BRANCHES: Branch[] = [
  { name: "한빛역 지점", address: "한빛동 새롬로 12", meters: 180, open: true, services: ["통장 만들기", "대출 상담", "환전"] },
  { name: "새롬로 지점", address: "한빛동 새롬로 48", meters: 350, open: true, services: ["통장 만들기", "환전"] },
  { name: "한빛시장 출장소", address: "한빛동 시장길 7", meters: 420, open: false, services: ["통장 만들기"] },
  { name: "한빛구청 지점", address: "한빛동 구청로 1", meters: 610, open: true, services: ["통장 만들기", "대출 상담"] },
  { name: "푸른빌딩 지점", address: "한빛동 푸른로 203", meters: 780, open: true, services: ["대출 상담"] },
  { name: "한빛공원 지점", address: "한빛동 공원로 35", meters: 940, open: false, services: ["통장 만들기", "환전"] },
  { name: "한빛남부 지점", address: "한빛동 남부순환길 118", meters: 1200, open: true, services: ["통장 만들기", "대출 상담", "환전"] },
  { name: "한빛사거리 지점", address: "한빛동 새롬로 156", meters: 1500, open: true, services: ["통장 만들기"] },
  { name: "한빛테크 지점", address: "한빛동 미래로 20", meters: 1800, open: true, services: ["통장 만들기", "대출 상담"] },
  { name: "별내림역 지점", address: "별내림동 은하로 9", meters: 3400, open: false, services: ["통장 만들기", "환전"] },
];

type Conditions = { open: "all" | "open"; services: string[]; sort: "near" | "name" };

const START: Conditions = { open: "open", services: [], sort: "near" };
const CLEARED: Conditions = { open: "all", services: [], sort: "near" };

const distance = (m: number) => (m < 1000 ? `${m}m` : `${(m / 1000).toFixed(1)}km`);
const isCleared = (c: Conditions) => c.open === "all" && c.services.length === 0;

function summary(c: Conditions) {
  const services = c.services.length > 1 ? `${c.services[0]} 외 ${c.services.length - 1}개` : c.services[0];
  return [c.open === "open" ? "영업 중" : "전체", services, c.sort === "near" ? "가까운 순" : "이름순"].filter(Boolean).join(" · ");
}

function find(query: string, c: Conditions) {
  const word = query.trim();
  return BRANCHES.filter((b) => (b.name.includes(word) || b.address.includes(word)) && (c.open === "all" || b.open) && c.services.every((s) => b.services.includes(s))).sort((a, b) =>
    c.sort === "near" ? a.meters - b.meters : a.name.localeCompare(b.name, "ko"),
  );
}

export default function BranchSearchScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="지점 찾기" left={<TopBarBackButton />} />
          <OfflineBanner />
          <BranchSearch key={state} scene={state} />
        </>
      )}
    </ScreenFrame>
  );
}

function BranchSearch({ scene }: { scene: string }) {
  const [query, setQuery] = useState(scene === "비어 있음" ? "별내림동" : "한빛동");
  const [conditions, setConditions] = useState(START);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [load, setLoad] = useState<"done" | "loading" | "failed">(scene === "기다림" ? "loading" : scene === "실패" ? "failed" : "done");
  const [slow, setSlow] = useState(false);
  const [retrying, setRetrying] = useState(false);

  // 4초가 넘으면 지금 하는 일을 알리고, 10초가 넘으면 실패로 바꾼다(docs/UX.md "로딩")
  useEffect(() => {
    if (load !== "loading") return;
    const notice = setTimeout(() => setSlow(true), 4000);
    const fail = setTimeout(() => setLoad("failed"), 10000);
    return () => {
      clearTimeout(notice);
      clearTimeout(fail);
    };
  }, [load]);

  useEffect(() => {
    if (!retrying) return;
    const timer = setTimeout(() => {
      setRetrying(false);
      setLoad("done");
    }, 1600);
    return () => clearTimeout(timer);
  }, [retrying]);

  const results = find(query, conditions);
  const word = query.trim();

  return (
    <main className="flex flex-1 flex-col pt-nav-to-title" aria-busy={load === "loading" || undefined}>
      <form
        role="search"
        className="px-screen-margin"
        onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <Input
          label="지역이나 지점 이름"
          placeholder="한빛동"
          enterKeyHint="search"
          autoComplete="off"
          suffix={<Search aria-hidden className="size-20" />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
        />
      </form>

      <div className="flex min-h-touch-min items-center justify-between gap-16 px-screen-margin pt-12">
        <p role="status" className="shrink-0 text-label-md text-neutral-muted">
          {load === "done" ? `${results.length}곳` : load === "loading" && slow ? "지점을 찾고 있어요" : ""}
        </p>
        <TextButton aria-haspopup="dialog" aria-label={`검색 조건 바꾸기, 지금 ${summary(conditions)}`} className="min-w-0" onClick={() => setSheetOpen(true)}>
          <span className="truncate">{summary(conditions)}</span>
          <ChevronDown aria-hidden className="size-16 shrink-0" />
        </TextButton>
      </div>

      {load === "loading" && <LoadingRows />}

      {load === "failed" && (
        <StateBody>
          <Result
            tone="critical"
            title="지점을 불러오지 못했어요"
            description="인터넷 연결을 확인하고 다시 시도해 주세요"
            action={
              <Button size="md" loading={retrying} onClick={() => setRetrying(true)}>
                다시 시도
              </Button>
            }
          />
        </StateBody>
      )}

      {load === "done" && results.length > 0 && (
        <ul className="pb-screen-bottom">
          {results.map((b) => (
            <li key={b.name}>
              <ListItem
                title={b.name}
                description={`${distance(b.meters)} · ${b.address}`}
                suffix={
                  <Badge size="sm" tone={b.open ? "positive" : "neutral"}>
                    {b.open ? "영업중" : "영업종료"}
                  </Badge>
                }
                onClick={() => {}}
              />
            </li>
          ))}
        </ul>
      )}

      {load === "done" && results.length === 0 && (
        <StateBody>
          <Result
            tone="neutral"
            title={
              <>
                <span className="wrap-anywhere">&quot;{word}&quot;</span>
                <br />
                검색 결과가 없어요
              </>
            }
            description={isCleared(conditions) ? "다른 지역이나 지점 이름으로 찾아보세요" : "조건을 초기화하거나 다른 이름으로 찾아보세요"}
            action={
              isCleared(conditions) ? (
                <Button size="md" variant="outline" onClick={() => setQuery("")}>
                  검색어 지우기
                </Button>
              ) : (
                <Button size="md" variant="outline" onClick={() => setConditions({ ...CLEARED, sort: conditions.sort })}>
                  조건 초기화
                </Button>
              )
            }
          />
        </StateBody>
      )}

      <ConditionSheet open={sheetOpen} onOpenChange={setSheetOpen} value={conditions} onApply={setConditions} />
    </main>
  );
}

// 인터넷이 끊기면 Top bar 아래에 알리고, 연결되면 사라진다(docs/PATTERNS.md "상태별 구성")
function OfflineBanner() {
  const online = useSyncExternalStore(
    (notify) => {
      window.addEventListener("online", notify);
      window.addEventListener("offline", notify);
      return () => {
        window.removeEventListener("online", notify);
        window.removeEventListener("offline", notify);
      };
    },
    () => navigator.onLine,
    () => true,
  );
  return online ? null : <Banner tone="critical" description="인터넷이 끊겼어요. 연결을 확인해 주세요." />;
}

// 검색 조건 시트: "적용하기"를 눌러야 결과에 반영한다(docs/PATTERNS.md "검색 조건 시트")
function ConditionSheet({ open, onOpenChange, value, onApply }: { open: boolean; onOpenChange: (open: boolean) => void; value: Conditions; onApply: (c: Conditions) => void }) {
  const [draft, setDraft] = useState(value);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(value);
  }

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="검색 조건"
      footer={
        <>
          <Button variant="secondary" onClick={() => setDraft(CLEARED)}>
            초기화
          </Button>
          <Button
            onClick={() => {
              onApply(draft);
              onOpenChange(false);
            }}
          >
            적용하기
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-24">
        <ConditionGroup name="영업 상태">
          <SegmentedControl
            aria-label="영업 상태"
            value={draft.open}
            onValueChange={(v) => setDraft({ ...draft, open: v as Conditions["open"] })}
            options={[
              { value: "all", label: "전체" },
              { value: "open", label: "영업 중" },
            ]}
          />
        </ConditionGroup>
        <ConditionGroup name="하는 일">
          <ChipGroup type="multiple" aria-label="하는 일" value={draft.services} onValueChange={(v) => setDraft({ ...draft, services: SERVICES.filter((s) => v.includes(s)) })}>
            {SERVICES.map((s) => (
              <ChipGroupItem key={s} value={s}>
                {s}
              </ChipGroupItem>
            ))}
          </ChipGroup>
        </ConditionGroup>
        <ConditionGroup name="순서">
          <SegmentedControl
            aria-label="순서"
            value={draft.sort}
            onValueChange={(v) => setDraft({ ...draft, sort: v as Conditions["sort"] })}
            options={[
              { value: "near", label: "가까운 순" },
              { value: "name", label: "이름순" },
            ]}
          />
        </ConditionGroup>
      </div>
    </BottomSheet>
  );
}

function ConditionGroup({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-12">
      <h3 className="text-label-md text-neutral">{name}</h3>
      {children}
    </section>
  );
}

function LoadingRows() {
  return (
    <div className="flex flex-col">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center justify-between gap-12 px-screen-margin py-12">
          <div className="flex flex-1 flex-col gap-6">
            <Skeleton className="h-20 w-2/5" />
            <Skeleton className="h-16 w-3/5" />
          </div>
          <Skeleton className="h-20 w-48" />
        </div>
      ))}
    </div>
  );
}

// 결과 자리 가운데보다 위에 둔다. 하단 고정 버튼이 없는 화면이다
function StateBody({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift-no-button)">{children}</div>;
}
