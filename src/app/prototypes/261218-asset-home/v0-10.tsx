"use client";

// v0.10: v0.8 · v0.9의 제목 24가 너무 커서 v0.7로 되돌림(Top bar 44 · 위 20 · 제목 18). 화면은 v0.7과 같다
// 남은 과제: Top bar 제목("자산")과 카드 제목("내 계좌" · "최근 거래")이 둘 다 title-sm 18이라 위계가 나뉘지 않는다. 크기 조정이 필요해 보인다(규칙 안에서는 못 고쳐 기록만 함)
// v0.7: Top bar 높이 44로 되돌리고 제목 아래 10을 없앰(위 20 + 제목 줄 24 = 44). 제목 ~ 첫 카드는 Top bar 아래 20
// v0.6: Top bar 위 ~ 제목을 10에서 20으로(제목 아래 10은 그대로, Top bar 높이 44 → 54)
// v0.5: Top bar 제목을 왼쪽 정렬로. 컴포넌트는 고치지 않고 제목을 left 자리에 넣었다(Top bar 좌우 6 + 10 = 본문 좌우 16에 맞춤)
// v0.4: 실패(모든 블록) 장면은 Top bar · 본문 배경을 흰색(bg.layer-default, #ffffff)으로
// v0.3: Top bar 배경을 본문과 같은 회색 바탕(bg.layer-basement)으로
// v0.2: 블록 카드 테두리를 없애고, 카드 안 목록 줄과 줄 사이를 20으로(줄 위아래 10)
// 브리프: briefs/261218-asset-home.md · 화면 성격: 홈
// 상태 장면: 정상 · 기다림 · 비어 있음 · 실패(한 블록) · 실패(모든 블록)
// 기다림 · 비어 있음 · 실패는 블록마다 보여 주고, 모든 블록이 실패했을 때만 본문 전체를 실패로 바꾼다(docs/PATTERNS.md "화면 성격별 상태 장면")

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TextButton } from "@/components/ui/text-button";
import { TopBar } from "@/components/ui/top-bar";

export const STATES = ["정상", "기다림", "비어 있음", "실패(한 블록)", "실패(모든 블록)"] as const;

// 예시 값은 모두 지어낸 값이다
const ACCOUNTS = [
  { name: "모아 입출금통장", bank: "모아은행", balance: "2,350,000원", initial: "모", tone: "bg-brand-tint text-brand-contrast" },
  { name: "하늘 자유적금", bank: "하늘저축은행", balance: "5,000,000원", initial: "하", tone: "bg-informative-tint text-informative-contrast" },
  { name: "별빛 CMA", bank: "별빛증권", balance: "1,820,400원", initial: "별", tone: "bg-positive-tint text-positive-contrast" },
];
const TOTAL = "9,170,400원";
const SPENT = "1,284,500원";
const DEALS = [
  { name: "모아상사 급여", date: "12월 18일 · 입금", amount: "+3,200,000원", income: true },
  { name: "별빛편의점", date: "12월 17일 · 출금", amount: "−4,800원", income: false },
  { name: "박진영", date: "12월 16일 · 출금", amount: "−30,000원", income: false },
];

// 불러오기가 10초 안에 끝나지 않으면 실패로 바꾼다(docs/UX.md "로딩")
const LOAD_TIMEOUT_MS = 10000;

export function render(state: string) {
  return (
    <>
      <TopBar
        left={<h1 className="px-10 text-title-sm text-neutral">자산</h1>}
        className={state === "실패(모든 블록)" ? "items-end pt-20" : "items-end bg-layer-basement pt-20"}
      />
      {state === "정상" && <Blocks mode="normal" />}
      {state === "기다림" && <Loading />}
      {state === "비어 있음" && <Blocks mode="empty" />}
      {state === "실패(한 블록)" && <Blocks mode="dealsFailed" />}
      {state === "실패(모든 블록)" && <AllFailed />}
    </>
  );
}

type Mode = "normal" | "empty" | "loading" | "dealsFailed";

// 회색 바탕 위에 블록 카드를 위에서 아래로. Top bar 아래 20 · 좌우 16 · 카드 사이 12
function Blocks({ mode }: { mode: Mode }) {
  return (
    <main className="flex flex-1 flex-col gap-12 bg-layer-basement px-screen-margin pt-nav-to-title pb-32">
      <SummaryBlock label="총자산" amount={mode === "empty" ? "0원" : TOTAL} loading={mode === "loading"} />
      <AccountsBlock mode={mode} />
      <SummaryBlock label="12월 지출" amount={mode === "empty" ? "0원" : SPENT} loading={mode === "loading"} />
      <DealsBlock mode={mode} />
    </main>
  );
}

// 총자산 · 이번 달 지출: 이름 + 큰 금액. 카드 전체를 누르면 상세로 간다(이번에 만들지 않음)
function SummaryBlock({ label, amount, loading }: { label: string; amount: string; loading: boolean }) {
  return (
    <Card role="button" tabIndex={0} aria-busy={loading || undefined} className="border-0 flex-row items-center gap-12 active:bg-transparent-pressed">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <p className="text-body-md text-neutral-muted">{label}</p>
        {loading ? <Skeleton className="h-32 w-1/2" /> : <p className="text-title-lg">{amount}</p>}
      </div>
      <ChevronRight aria-hidden className="size-20 shrink-0 text-neutral-subtle" />
    </Card>
  );
}

// 목록 카드: 제목 아래 목록. 목록 줄이 좌우 16을 갖고 있어 카드 여백과 겹치지 않게 -mx-16
// 줄 위아래 10이라 줄과 줄 사이 20. 제목 ~ 첫 줄 · 마지막 줄 ~ 카드 아래는 6 + 10 = 16
function ListCard({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="gap-6 border-0 pb-6">
      <CardHeader>
        <CardTitle className="flex-1">{title}</CardTitle>
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <div className="-mx-16 flex flex-col">{children}</div>
    </Card>
  );
}

// 블록 안 비어 있음 · 실패 문장. 목록 줄과 같은 좌우 여백
function BlockMessage({ text, action }: { text: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-16 px-16 py-10">
      <p className="text-body-md text-neutral-muted">{text}</p>
      {action}
    </div>
  );
}

function RowSkeleton({ withPrefix }: { withPrefix?: boolean }) {
  return (
    <div className="flex items-center gap-12 px-16 py-10">
      {withPrefix && <Skeleton radius="full" className="size-40 shrink-0" />}
      <div className="flex flex-1 flex-col gap-4">
        <Skeleton className="h-16 w-1/2" />
        <Skeleton className="h-12 w-1/3" />
      </div>
      <Skeleton className="h-16 w-1/4" />
    </div>
  );
}

function AccountsBlock({ mode }: { mode: Mode }) {
  return (
    <ListCard title="내 계좌">
      {mode === "loading" && [0, 1, 2].map((i) => <RowSkeleton key={i} withPrefix />)}
      {mode === "empty" && <BlockMessage text="연결된 계좌가 없어요" action={<Button size="md">계좌 연결하기</Button>} />}
      {(mode === "normal" || mode === "dealsFailed") &&
        ACCOUNTS.map((a) => (
          <ListItem
            key={a.name}
            size="md"
            className="py-10"
            withArrow
            prefix={<Avatar size="sm" className={a.tone} fallback={<span className={a.tone}>{a.initial}</span>} />}
            title={a.name}
            description={a.bank}
            suffix={<span className="text-emphasis-md text-neutral">{a.balance}</span>}
          />
        ))}
    </ListCard>
  );
}

function DealsBlock({ mode }: { mode: Mode }) {
  return (
    <ListCard
      title="최근 거래"
      action={mode === "normal" ? <TextButton withArrow>전체 보기</TextButton> : undefined}
    >
      {mode === "loading" && [0, 1, 2].map((i) => <RowSkeleton key={i} />)}
      {mode === "empty" && <BlockMessage text="아직 거래가 없어요" />}
      {mode === "dealsFailed" && <BlockMessage text="거래를 불러오지 못했어요" action={<TextButton tone="brand">다시 시도</TextButton>} />}
      {mode === "normal" &&
        DEALS.map((d) => (
          <ListItem
            key={d.name}
            size="md"
            className="py-10"
            title={d.name}
            description={d.date}
            suffix={<span className={d.income ? "text-emphasis-md text-informative" : "text-emphasis-md text-neutral"}>{d.amount}</span>}
          />
        ))}
    </ListCard>
  );
}

// 기다림: 블록마다 실제 모양과 같은 회색 자리. 10초가 넘으면 모든 블록이 실패라 본문 전체를 실패로
function Loading() {
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);
  if (timedOut) return <AllFailed />;
  return <Blocks mode="loading" />;
}

// 모든 블록이 실패했을 때만 본문 전체를 실패로. 가운데보다 살짝 위
function AllFailed() {
  return (
    <main className="flex flex-1 flex-col bg-layer-default">
      <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">
        <Result tone="critical" title="자산 정보를 불러오지 못했어요" description="잠시 뒤에 다시 시도해 주세요" action={<Button size="md">다시 시도</Button>} />
      </div>
    </main>
  );
}
