"use client";

// v0.6: ▾ ~ 오른쪽 화살표를 2 줄임(약 23 → 21). ▾ 자리(16) 오른쪽 빈 곳 안으로 "12월" 버튼 끝을 2 당겨서, 누르는 영역끼리는 겹치지 않는다
// v0.5: 달 이동 화살표 ~ "12월" 사이를 눈에 보이는 25 → 19로(누르는 영역 44는 지키고 겹치지 않게). 버튼 사이 4 → 2, "12월" 버튼 안 좌우 여백 4 → 0
// v0.4: 달 고르기 시트 제목을 묻는 문장 "어느 달 내역을 볼까요?"에서 짧은 명사 "월 선택"으로
// v0.3: 달 글자를 "12월"로만, 달 고르기 표시(⌄ 선)를 채운 삼각형(면)으로. 채운 삼각형은 채움 아이콘 모음에 없어 이 폴더에 임시로 그림(caret-down-fill.tsx)
// v0.2: "2026년 12월"을 누르면 달 고르기 시트(Bottom sheet), 달 이동 화살표 아이콘 24 → 18, 쓴 돈 금액 아래 구분선(Divider line)
// 브리프: briefs/261221-card-history.md · 화면 성격: 목록
// 상태 장면: 정상 · 기다림 · 비어 있음 · 실패
// 달 바꾸기 줄은 이미 아는 정보라 모든 장면에 그대로 두고, 그 아래(합계 · 내역)만 장면마다 바꾼다
// 정상 장면에서 달을 바꿔 볼 수 있다: 12월 · 11월은 내역이 있고, 그 밖의 달은 비어 있음

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { IconButton } from "@/components/ui/icon-button";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { CaretDownFill } from "./caret-down-fill";

export const STATES = ["정상", "기다림", "비어 있음", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
type Use = { place: string; time: string; plan: string; amount: string; canceled?: boolean };
type Day = { date: string; uses: Use[] };
const DEC: Day[] = [
  {
    date: "12월 20일 일요일",
    uses: [
      { place: "하늘마트 중앙점", time: "18:42", plan: "일시불", amount: "86,400원" },
      { place: "별빛커피", time: "14:05", plan: "일시불", amount: "6,800원" },
    ],
  },
  {
    date: "12월 18일 금요일",
    uses: [
      { place: "모아전자 온라인몰", time: "21:17", plan: "6개월 할부", amount: "720,000원" },
      { place: "구름택시", time: "23:50", plan: "일시불", amount: "18,300원" },
    ],
  },
  {
    date: "12월 15일 화요일",
    uses: [
      { place: "바다식당", time: "12:31", plan: "일시불", amount: "24,000원" },
      { place: "숲속서점", time: "19:12", plan: "일시불", amount: "32,000원", canceled: true },
    ],
  },
  {
    date: "12월 12일 토요일",
    uses: [
      { place: "하늘항공", time: "10:08", plan: "3개월 할부", amount: "412,000원" },
      { place: "별빛편의점", time: "08:47", plan: "일시불", amount: "3,500원" },
    ],
  },
];
const NOV: Day[] = [
  {
    date: "11월 28일 토요일",
    uses: [
      { place: "구름영화관", time: "19:40", plan: "일시불", amount: "28,000원" },
      { place: "하늘마트 중앙점", time: "11:12", plan: "일시불", amount: "54,200원" },
    ],
  },
  {
    date: "11월 9일 월요일",
    uses: [{ place: "바다주유소", time: "08:20", plan: "일시불", amount: "70,000원" }],
  },
];
const DATA: Record<number, { total: string; days: Day[] }> = {
  12: { total: "1,271,000원", days: DEC },
  11: { total: "152,200원", days: NOV },
};
const MONTHS = Array.from({ length: 12 }, (_, i) => 12 - i); // 12월부터 1월까지, 이번 달이 맨 위

export function render(state: string) {
  return <CardHistory state={state} />;
}

function CardHistory({ state }: { state: string }) {
  const [month, setMonth] = useState(12);
  const [sheetOpen, setSheetOpen] = useState(false);
  const data = DATA[month];

  return (
    <>
      <TopBar title="카드 사용내역" left={<TopBarBackButton />} />
      <main className="flex flex-1 flex-col pt-nav-to-title">
        <MonthBar month={month} onChange={setMonth} onOpenSheet={() => setSheetOpen(true)} />
        {state === "정상" && (data ? <Normal month={month} total={data.total} days={data.days} /> : <Empty month={month} onPrev={() => setMonth(month - 1)} />)}
        {state === "기다림" && <Loading month={month} />}
        {state === "비어 있음" && <Empty month={month} onPrev={() => setMonth(month - 1)} />}
        {state === "실패" && (
          <Center>
            <Result
              tone="critical"
              title="내역을 불러오지 못했어요"
              description="잠시 뒤에 다시 시도해 주세요"
              action={<Button size="md" variant="outline">다시 시도</Button>}
            />
          </Center>
        )}
      </main>

      <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen} title="월 선택">
        <ul className="-mx-(--bottom-sheet-padding)">
          {MONTHS.map((m) => (
            <li key={m}>
              <ListItem
                className="px-(--bottom-sheet-padding)"
                size="md"
                title={`2026년 ${m}월`}
                selected={m === month}
                onClick={() => {
                  setMonth(m);
                  setSheetOpen(false);
                }}
              />
            </li>
          ))}
        </ul>
      </BottomSheet>
    </>
  );
}

// 달 바꾸기: ‹ 12월 ▾ ›. 가운데 글자를 누르면 달 고르기 시트가 열린다
// 화살표 ~ 글자 간격: 화살표 그림 옆 빈 곳 6 + 버튼 안 여백 11 + 버튼 사이 2 = 19. 버튼 사이 2는 아이콘 버튼(40)의 누르는 영역(44)이 바깥으로 2 나온 만큼이라, 누르는 영역끼리 겹치지 않는 가장 가까운 거리다
// 화살표 아이콘은 Top bar 뒤로가기(24)와 구분되게 18. 버튼(40) 안 여백만큼 왼쪽으로 당겨 아이콘을 본문 좌우 16 근처에 맞춘다
function MonthBar({ month, onChange, onOpenSheet }: { month: number; onChange: (m: number) => void; onOpenSheet: () => void }) {
  return (
    <div className="flex items-center gap-2 px-screen-margin">
      <IconButton aria-label="지난달" className="-ml-10 [&_svg]:size-18" disabled={month === 1} onClick={() => onChange(month - 1)}>
        <ChevronLeft />
      </IconButton>
      <button
        type="button"
        onClick={onOpenSheet}
        aria-label={`2026년 ${month}월, 다른 달 고르기`}
        className="flex h-touch-min items-center gap-4 rounded-sm text-title-sm text-neutral active:bg-transparent-pressed"
      >
        {month}월
        <CaretDownFill aria-hidden className="-mr-2 size-16 text-neutral-subtle" />
      </button>
      <IconButton aria-label="다음 달" className="[&_svg]:size-18" disabled={month === 12} onClick={() => onChange(month + 1)}>
        <ChevronRight />
      </IconButton>
    </div>
  );
}

// 합계: 이름 + 큰 금액, 그 아래 구분선(위아래 16)
function Summary({ month, total, loading }: { month: number; total?: string; loading?: boolean }) {
  return (
    <>
      <div className="flex flex-col gap-4 px-screen-margin pt-8">
        <p className="text-body-md text-neutral-muted">{month}월에 쓴 돈</p>
        {loading ? <Skeleton className="h-32 w-1/2" /> : <p className="text-title-lg text-neutral">{total}</p>}
      </div>
      <Divider className="mt-16" />
    </>
  );
}

// 날짜별 묶음. 날짜 제목 아래 바로 목록 줄(줄 위 여백 12가 제목과의 간격). 묶음 사이는 12 + 줄 여백 12 = 24
function Normal({ month, total, days }: { month: number; total: string; days: Day[] }) {
  return (
    <>
      <Summary month={month} total={total} />
      <div className="flex flex-col gap-12 pt-16 pb-32">
        {days.map((day) => (
          <section key={day.date} className="flex flex-col">
            <h2 className="px-screen-margin text-body-sm text-neutral-subtle">{day.date}</h2>
            {day.uses.map((u) => (
              <ListItem
                key={u.place + u.time}
                size="md"
                onClick={() => {}}
                title={u.place}
                description={`${u.time} · ${u.plan}`}
                suffix={
                  u.canceled ? (
                    <>
                      <Badge variant="weak" tone="neutral">결제 취소</Badge>
                      <span className="text-emphasis-md text-neutral-subtle line-through">{u.amount}</span>
                    </>
                  ) : (
                    <span className="text-emphasis-md text-neutral">{u.amount}</span>
                  )
                }
              />
            ))}
          </section>
        ))}
      </div>
    </>
  );
}

// 기다림: 합계 금액과 내역 줄 자리를 실제와 같은 모양으로
function Loading({ month }: { month: number }) {
  return (
    <div aria-busy className="flex flex-col">
      <Summary month={month} loading />
      <div className="flex flex-col gap-12 pt-16">
        {[0, 1].map((g) => (
          <section key={g} className="flex flex-col">
            <Skeleton className="mx-16 h-12 w-1/4" />
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-12 px-16 py-12">
                <div className="flex flex-1 flex-col gap-4">
                  <Skeleton className="h-16 w-1/2" />
                  <Skeleton className="h-12 w-1/3" />
                </div>
                <Skeleton className="h-16 w-1/4" />
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

function Empty({ month, onPrev }: { month: number; onPrev: () => void }) {
  return (
    <Center>
      <Result
        tone="neutral"
        title={`${month}월에 쓴 내역이 없어요`}
        action={
          month > 1 ? (
            <Button size="md" variant="outline" onClick={onPrev}>
              지난달 내역 보기
            </Button>
          ) : undefined
        }
      />
    </Center>
  );
}

// 비어 있음 · 실패: 남은 본문 가운데보다 살짝 위
function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">{children}</div>;
}
