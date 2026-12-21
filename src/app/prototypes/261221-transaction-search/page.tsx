"use client";

// 브리프: briefs/261221-transaction-search.md · 화면 성격: 검색
// 상태 장면: 정상 · 기다림 · 비어 있음 · 실패
// 검색 입력칸은 모든 장면에 그대로 두고, 그 아래 결과 자리만 장면마다 바꾼다
// 정상 장면에서 입력칸에 글자를 치면 예시 결과가 바로 걸러진다

import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "비어 있음", "실패"] as const;

// 예시 값은 모두 지어낸 값이다. 날짜 최신순
type Tx = { name: string; date: string; memo: string; amount: string };
const TXS: Tx[] = [
  { name: "김하늘", date: "12월 3일", memo: "보냄 · 저녁값", amount: "-32,000원" },
  { name: "이도윤", date: "11월 28일", memo: "보냄", amount: "-15,000원" },
  { name: "김하늘", date: "11월 24일", memo: "보냄 · 생일 선물", amount: "-50,000원" },
  { name: "김하늘", date: "11월 9일", memo: "받음", amount: "+12,500원" },
  { name: "최바다", date: "11월 2일", memo: "보냄 · 회비", amount: "-30,000원" },
];

export default function TransactionSearchScreen() {
  return <ScreenFrame states={STATES}>{(state) => <TransactionSearch state={state} />}</ScreenFrame>;
}

function TransactionSearch({ state }: { state: string }) {
  const [query, setQuery] = useState(state === "비어 있음" ? "박서준" : "김하늘");
  const [prevState, setPrevState] = useState(state);
  if (state !== prevState) {
    setPrevState(state);
    setQuery(state === "비어 있음" ? "박서준" : "김하늘");
  }

  const q = query.trim();
  const results = q ? TXS.filter((t) => t.name.includes(q)) : [];

  return (
    <>
      <TopBar title="거래내역 검색" left={<TopBarBackButton />} />
      <main className="flex flex-1 flex-col pt-8">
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

        {(state === "정상" || state === "비어 있음") &&
          q &&
          (results.length > 0 ? <Results items={results} /> : <NoResult query={q} onClear={() => setQuery("")} />)}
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
    </>
  );
}

// 결과 수 → 결과 줄. 줄을 누르면 거래 상세(이번에 만들지 않음)
function Results({ items }: { items: Tx[] }) {
  return (
    <section className="flex flex-col pt-24 pb-32">
      <h2 className="px-screen-margin text-body-sm text-neutral-subtle">{items.length}건</h2>
      {items.map((t) => (
        <ListItem
          key={t.name + t.date}
          size="md"
          onClick={() => {}}
          title={t.name}
          description={`${t.date} · ${t.memo}`}
          suffix={<span className={t.amount.startsWith("+") ? "text-emphasis-md text-brand" : "text-emphasis-md text-neutral"}>{t.amount}</span>}
        />
      ))}
    </section>
  );
}

// 기다림: 결과 줄 자리를 실제와 같은 모양으로
function Loading() {
  return (
    <div aria-busy className="flex flex-col pt-24">
      <Skeleton className="mx-16 h-12 w-1/6" />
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
        description="다른 이름으로 찾아보세요"
        action={
          <Button size="md" variant="outline" onClick={onClear}>
            검색어 지우기
          </Button>
        }
      />
    </Center>
  );
}

// 비어 있음 · 실패: 남은 본문 가운데보다 살짝 위
function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">{children}</div>;
}
