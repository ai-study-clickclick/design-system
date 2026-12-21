"use client";

// 브리프: briefs/261221-card-history.md · 화면 성격: 목록
// 상태 장면: 정상 · 기다림 · 비어 있음 · 실패
// 달 바꾸기 줄은 이미 아는 정보라 모든 장면에 그대로 두고, 그 아래(합계 · 내역)만 장면마다 바꾼다

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "비어 있음", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
type Use = { place: string; time: string; plan: string; amount: string; canceled?: boolean };
const DAYS: { date: string; uses: Use[] }[] = [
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
const TOTAL = "1,271,000원";

export default function CardHistoryScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="카드 사용내역" left={<TopBarBackButton />} />
          <main className="flex flex-1 flex-col pt-nav-to-title">
            <MonthBar />
            {state === "정상" && <Normal />}
            {state === "기다림" && <Loading />}
            {state === "비어 있음" && (
              <Center>
                <Result tone="neutral" title="12월에 쓴 내역이 없어요" action={<Button size="md" variant="outline">지난달 내역 보기</Button>} />
              </Center>
            )}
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
        </>
      )}
    </ScreenFrame>
  );
}

// 달 바꾸기: ‹ 2026년 12월 ›. 이번 달이라 다음 달은 누를 수 없다. 버튼 안 여백만큼 왼쪽으로 당겨 글자를 본문 좌우 16에 맞춘다
function MonthBar() {
  return (
    <div className="flex items-center gap-4 px-screen-margin">
      <IconButton aria-label="지난달" className="-ml-8">
        <ChevronLeft />
      </IconButton>
      <p className="text-title-sm text-neutral">2026년 12월</p>
      <IconButton aria-label="다음 달" disabled>
        <ChevronRight />
      </IconButton>
    </div>
  );
}

// 합계: 이름 + 큰 금액
function Summary({ loading }: { loading?: boolean }) {
  return (
    <div className="flex flex-col gap-4 px-screen-margin pt-8">
      <p className="text-body-md text-neutral-muted">12월에 쓴 돈</p>
      {loading ? <Skeleton className="h-32 w-1/2" /> : <p className="text-title-lg text-neutral">{TOTAL}</p>}
    </div>
  );
}

// 날짜별 묶음. 날짜 제목 아래 바로 목록 줄(줄 위 여백 12가 제목과의 간격). 묶음 사이는 12 + 줄 여백 12 = 24
function Normal() {
  return (
    <>
      <Summary />
      <div className="flex flex-col gap-12 pt-32 pb-32">
        {DAYS.map((day) => (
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
function Loading() {
  return (
    <div aria-busy className="flex flex-col">
      <Summary loading />
      <div className="flex flex-col gap-12 pt-32">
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

// 비어 있음 · 실패: 남은 본문 가운데보다 살짝 위
function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">{children}</div>;
}
