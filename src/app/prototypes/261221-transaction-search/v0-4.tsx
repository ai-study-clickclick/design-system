"use client";

// v0.4: 잔액을 통장 이름 · 번호 아래 줄로(왼쪽 정렬), 위 여백 20 → 24, 검색 조건 버튼 글자 굵게(label-md 700) → 보통(body-md 400)
// v0.3: 계좌번호 다 보이게, 통장 이름을 누르면 통장 고르기 시트(드롭다운 버튼), 잔액은 같은 줄 오른쪽, 위 여백 8 → 20(space.nav-to-title)
// v0.2: 맨 위에 내 통장 정보(이름 · 번호 · 잔액), 결과 수 오른쪽에 검색 조건 버튼 → 검색 조건 시트(조회기간 · 입출금유형 · 순서 · 금액)
// v0.1: 검색 입력칸 → 결과 수 → 결과 목록
// 브리프: briefs/261221-transaction-search.md · 화면 성격: 검색
// 상태 장면: 정상 · 기다림 · 비어 있음 · 실패
// 통장 정보와 검색 입력칸 · 조건 줄은 모든 장면에 그대로 두고, 그 아래 결과 자리만 장면마다 바꾼다
// 오늘은 2026년 12월 21일로 본다. 조회기간 기본값은 3개월(지난달 보낸 돈이 보이게)

import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { ChipGroup, ChipGroupItem } from "@/components/ui/chip";
import { DateInput } from "@/components/ui/date-input";
import { Divider } from "@/components/ui/divider";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";

export const STATES = ["정상", "기다림", "비어 있음", "실패"] as const;

const TODAY = new Date(2026, 11, 21);

// 예시 값은 모두 지어낸 값이다
type Account = { id: string; name: string; number: string; balance: string };
const ACCOUNTS: Account[] = [
  { id: "a1", name: "하늘은행 입출금통장", number: "110-482-123456", balance: "1,250,000원" },
  { id: "a2", name: "하늘은행 생활비통장", number: "110-731-908214", balance: "384,500원" },
  { id: "a3", name: "별빛은행 월급통장", number: "3333-07-5512894", balance: "2,076,300원" },
];

// amount: 들어온 돈은 +, 나간 돈은 -
type Tx = { name: string; date: Date; memo: string; amount: number };
const TXS: Tx[] = [
  { name: "김하늘", date: new Date(2026, 11, 3), memo: "보냄 · 저녁값", amount: -32000 },
  { name: "이도윤", date: new Date(2026, 10, 28), memo: "보냄", amount: -15000 },
  { name: "김하늘", date: new Date(2026, 10, 24), memo: "보냄 · 생일 선물", amount: -50000 },
  { name: "김하늘", date: new Date(2026, 10, 9), memo: "받음", amount: 12500 },
  { name: "최바다", date: new Date(2026, 10, 2), memo: "보냄 · 회비", amount: -30000 },
  { name: "김하늘", date: new Date(2026, 7, 15), memo: "보냄 · 여행비", amount: -240000 },
];

type Period = "1개월" | "3개월" | "6개월" | "직접 입력";
type Kind = "전체" | "입금" | "출금";
type Order = "최신순" | "과거순";
type AmountMode = "전체" | "직접 입력";
type Filter = { period: Period; from?: Date; to?: Date; kind: Kind; order: Order; amountMode: AmountMode; min: string; max: string };
const DEFAULT_FILTER: Filter = { period: "3개월", kind: "전체", order: "최신순", amountMode: "전체", min: "", max: "" };

const monthsAgo = (n: number) => new Date(TODAY.getFullYear(), TODAY.getMonth() - n, TODAY.getDate());
const won = (n: number) => `${n > 0 ? "+" : "-"}${Math.abs(n).toLocaleString("ko-KR")}원`;
const dateText = (d: Date) => `${d.getMonth() + 1}월 ${d.getDate()}일`;
const digits = (v: string) => v.replace(/\D/g, "");
const withComma = (v: string) => (v ? Number(v).toLocaleString("ko-KR") : "");

function applyFilter(items: Tx[], q: string, f: Filter) {
  const start = f.period === "직접 입력" ? f.from : monthsAgo(f.period === "1개월" ? 1 : f.period === "3개월" ? 3 : 6);
  const end = f.period === "직접 입력" ? f.to : TODAY;
  const min = f.amountMode === "직접 입력" && f.min ? Number(f.min) : undefined;
  const max = f.amountMode === "직접 입력" && f.max ? Number(f.max) : undefined;
  const list = items.filter((t) => {
    if (!t.name.includes(q)) return false;
    if (start && t.date < start) return false;
    if (end && t.date > end) return false;
    if (f.kind === "입금" && t.amount < 0) return false;
    if (f.kind === "출금" && t.amount > 0) return false;
    const abs = Math.abs(t.amount);
    if (min !== undefined && abs < min) return false;
    if (max !== undefined && abs > max) return false;
    return true;
  });
  return list.sort((a, b) => (f.order === "최신순" ? b.date.getTime() - a.date.getTime() : a.date.getTime() - b.date.getTime()));
}

export function render(state: string) {
  return <TransactionSearch state={state} />;
}

function TransactionSearch({ state }: { state: string }) {
  const firstQuery = (s: string) => (s === "비어 있음" ? "박서준" : "김하늘");
  const [query, setQuery] = useState(firstQuery(state));
  const [prevState, setPrevState] = useState(state);
  if (state !== prevState) {
    setPrevState(state);
    setQuery(firstQuery(state));
  }
  const [filter, setFilter] = useState<Filter>(DEFAULT_FILTER);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [account, setAccount] = useState(ACCOUNTS[0]);
  const [accountSheetOpen, setAccountSheetOpen] = useState(false);

  const q = query.trim();
  const results = q ? applyFilter(TXS, q, filter) : [];
  const showList = state === "정상" || state === "비어 있음";

  return (
    <>
      <TopBar title="거래내역 검색" left={<TopBarBackButton />} />
      <main className="flex flex-1 flex-col pt-24">
        <AccountBar account={account} onOpen={() => setAccountSheetOpen(true)} />
        <Divider variant="thick" className="my-16" />

        <div className="px-screen-margin">
          <Input
            type="search"
            enterKeyHint="search"
            aria-label="받는 사람 이름으로 검색"
            placeholder="받는 사람 이름"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            prefix={<Search aria-hidden className="size-20" />}
            suffix={
              query ? (
                <IconButton size="sm" aria-label="검색어 지우기" onClick={() => setQuery("")}>
                  <X />
                </IconButton>
              ) : undefined
            }
          />
        </div>

        <ConditionBar
          count={showList && q && results.length > 0 ? `${results.length}건` : undefined}
          filter={filter}
          onOpen={() => setSheetOpen(true)}
        />

        {showList && q && (results.length > 0 ? <Results items={results} /> : <NoResult query={q} onClear={() => setQuery("")} />)}
        {state === "기다림" && <Loading />}
        {state === "실패" && (
          <Center>
            <Result
              tone="critical"
              title="검색 결과를 불러오지 못했어요"
              description="잠시 뒤에 다시 시도해 주세요"
              action={<Button size="md" variant="outline">다시 시도</Button>}
            />
          </Center>
        )}
      </main>

      <BottomSheet open={accountSheetOpen} onOpenChange={setAccountSheetOpen} title="통장 선택">
        <ul className="-mx-(--bottom-sheet-padding)">
          {ACCOUNTS.map((a) => (
            <li key={a.id}>
              <ListItem
                className="px-(--bottom-sheet-padding)"
                size="md"
                title={a.name}
                description={a.number}
                selected={a.id === account.id}
                onClick={() => {
                  setAccount(a);
                  setAccountSheetOpen(false);
                }}
              />
            </li>
          ))}
        </ul>
      </BottomSheet>

      <FilterSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        value={filter}
        onApply={(f) => {
          setFilter(f);
          setSheetOpen(false);
        }}
      />
    </>
  );
}

// 내 통장 정보: 통장 이름 ⌄ + 계좌번호(누르면 통장 고르기 시트) → 그 아래 잔액
// 이름 · 번호 묶음 전체가 버튼이라 누르는 영역이 44를 넘는다
function AccountBar({ account, onOpen }: { account: Account; onOpen: () => void }) {
  return (
    <section aria-label="내 통장" className="flex flex-col items-start gap-8 px-screen-margin">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${account.name} ${account.number}, 다른 통장 고르기`}
        className="-mx-4 flex min-w-0 flex-col items-start gap-2 rounded-sm px-4 py-2 text-left active:bg-transparent-pressed"
      >
        <span className="flex items-center gap-4 text-body-md text-neutral">
          {account.name}
          <ChevronDown aria-hidden className="size-16 text-neutral-subtle" />
        </span>
        <span className="text-body-sm text-neutral-subtle">{account.number}</span>
      </button>
      <p className="text-title-lg text-neutral">{account.balance}</p>
    </section>
  );
}

// 결과 수(왼쪽) + 검색 조건 버튼(오른쪽). 버튼을 누르면 검색 조건 시트
function ConditionBar({ count, filter, onOpen }: { count?: string; filter: Filter; onOpen: () => void }) {
  const period = filter.period === "직접 입력" ? "기간 지정" : filter.period;
  const label = `${period} · ${filter.kind} · ${filter.order}`;
  return (
    <div className="flex items-center justify-between gap-12 px-screen-margin pt-16">
      <h2 className="text-body-sm text-neutral-subtle">{count}</h2>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`검색 조건: ${label}, 바꾸기`}
        className="-mr-4 flex h-touch-min items-center gap-4 rounded-sm px-4 text-body-md text-neutral-muted active:bg-transparent-pressed"
      >
        {label}
        <ChevronDown aria-hidden className="size-16 text-neutral-subtle" />
      </button>
    </div>
  );
}

// 결과 줄. 누르면 거래 상세(이번에 만들지 않음)
function Results({ items }: { items: Tx[] }) {
  return (
    <section className="flex flex-col pb-32">
      {items.map((t) => (
        <ListItem
          key={t.name + t.date.getTime()}
          size="md"
          onClick={() => {}}
          title={t.name}
          description={`${dateText(t.date)} · ${t.memo}`}
          suffix={<span className={t.amount > 0 ? "text-emphasis-md text-brand" : "text-emphasis-md text-neutral"}>{won(t.amount)}</span>}
        />
      ))}
    </section>
  );
}

// 기다림: 결과 줄 자리를 실제와 같은 모양으로
function Loading() {
  return (
    <div aria-busy className="flex flex-col">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-12 px-16 py-12">
          <div className="flex flex-1 flex-col gap-4">
            <Skeleton className="h-16 w-1/3" />
            <Skeleton className="h-12 w-1/2" />
          </div>
          <Skeleton className="h-16 w-1/4" />
        </div>
      ))}
    </div>
  );
}

function NoResult({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <Center>
      <Result
        tone="neutral"
        title={`"${query}" 검색 결과가 없어요`}
        description="다른 이름이나 조건으로 찾아보세요"
        action={
          <Button size="md" variant="outline" onClick={onClear}>
            검색어 지우기
          </Button>
        }
      />
    </Center>
  );
}

// 검색 조건 시트: 고른 값은 "적용하기"를 눌러야 반영된다. "초기화"는 시트 안 값을 기본값으로
function FilterSheet({
  open,
  onOpenChange,
  value,
  onApply,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: Filter;
  onApply: (f: Filter) => void;
}) {
  const [draft, setDraft] = useState<Filter>(value);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(value);
  }
  const set = (patch: Partial<Filter>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title="검색 조건"
      footer={
        <>
          <Button variant="secondary" onClick={() => setDraft(DEFAULT_FILTER)}>
            초기화
          </Button>
          <Button onClick={() => onApply(draft)}>적용하기</Button>
        </>
      }
    >
      <div className="flex flex-col gap-24">
        <Group title="조회기간">
          <ChipGroup type="single" aria-label="조회기간" value={draft.period} onValueChange={(v) => set({ period: v as Period })}>
            {(["1개월", "3개월", "6개월", "직접 입력"] as const).map((p) => (
              <ChipGroupItem key={p} value={p}>
                {p}
              </ChipGroupItem>
            ))}
          </ChipGroup>
          {draft.period === "직접 입력" && (
            <div className="flex items-center gap-8">
              <DateInput className="flex-1" placeholder="시작일" value={draft.from} onValueChange={(d) => set({ from: d })} />
              <span className="text-body-md text-neutral-subtle">~</span>
              <DateInput className="flex-1" placeholder="끝일" value={draft.to} onValueChange={(d) => set({ to: d })} />
            </div>
          )}
        </Group>

        <Group title="입출금유형">
          <ChipGroup type="single" aria-label="입출금유형" value={draft.kind} onValueChange={(v) => set({ kind: v as Kind })}>
            {(["전체", "입금", "출금"] as const).map((k) => (
              <ChipGroupItem key={k} value={k}>
                {k}
              </ChipGroupItem>
            ))}
          </ChipGroup>
        </Group>

        <Group title="순서">
          <ChipGroup type="single" aria-label="순서" value={draft.order} onValueChange={(v) => set({ order: v as Order })}>
            {(["최신순", "과거순"] as const).map((o) => (
              <ChipGroupItem key={o} value={o}>
                {o}
              </ChipGroupItem>
            ))}
          </ChipGroup>
        </Group>

        <Group title="금액">
          <ChipGroup type="single" aria-label="금액" value={draft.amountMode} onValueChange={(v) => set({ amountMode: v as AmountMode })}>
            {(["전체", "직접 입력"] as const).map((a) => (
              <ChipGroupItem key={a} value={a}>
                {a}
              </ChipGroupItem>
            ))}
          </ChipGroup>
          {draft.amountMode === "직접 입력" && (
            <div className="flex items-center gap-8">
              <Input
                className="flex-1"
                inputMode="numeric"
                aria-label="최소 금액"
                placeholder="최소 금액"
                value={withComma(draft.min)}
                onChange={(e) => set({ min: digits(e.target.value) })}
                suffix="원"
              />
              <span className="text-body-md text-neutral-subtle">~</span>
              <Input
                className="flex-1"
                inputMode="numeric"
                aria-label="최대 금액"
                placeholder="최대 금액"
                value={withComma(draft.max)}
                onChange={(e) => set({ max: digits(e.target.value) })}
                suffix="원"
              />
            </div>
          )}
        </Group>
      </div>
    </BottomSheet>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-12">
      <h3 className="text-label-md text-neutral">{title}</h3>
      {children}
    </section>
  );
}

// 비어 있음 · 실패: 남은 본문 가운데보다 살짝 위
function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">{children}</div>;
}
