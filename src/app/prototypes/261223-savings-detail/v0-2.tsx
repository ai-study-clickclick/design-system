"use client";

// v0.2: 유의사항 점 크기를 4px로 줄임
// 브리프: briefs/261223-savings-detail.md · 화면 성격: 상세
// 상태 장면: 정상 · 기다림(본문 자리 Skeleton) · 실패(불러오기 실패, 다시 시도) · 이용 불가(판매 종료, Banner + 하단 버튼 "다른 적금 보기")

import { useState } from "react";
import { PiggyBank } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { ImageSlot } from "../image-slot";

export const STATES = ["정상", "기다림", "실패", "이용 불가"] as const;

// 예시 값은 모두 지어낸 값이다
const PRODUCT = {
  name: "딸깍 차곡 적금",
  description: "1년 동안 한 달에 한 번, 차곡차곡 모아요",
  maxRate: "연 4.5%",
  baseRate: "연 2.5%",
  term: "12개월",
  target: "만 19세 이상 개인",
  monthly: "1만 원 ~ 50만 원",
};

const PREFERENTIAL = [
  { label: "급여 이체", value: "연 1.0%p" },
  { label: "자동이체로 넣기", value: "연 0.5%p" },
  { label: "마케팅 알림 받기", value: "연 0.5%p" },
];

const JOIN_INFO = [
  { label: "가입 방법", value: "앱" },
  { label: "가입할 수 있는 수", value: "1명당 1개" },
  { label: "중도해지 금리", value: "연 1.0%" },
];

const NOTICES = [
  "우대 금리는 만기까지 조건을 지켰을 때 받을 수 있어요",
  "만기 전에 해지하면 중도해지 금리가 적용돼요",
  "금리는 가입한 날 기준이고, 가입 뒤에는 바뀌지 않아요",
];

const DOCUMENTS = [
  {
    title: "적금 기본약관",
    body: "이 약관은 딸깍은행과 예금주 사이의 적립식 예금 거래에 관한 기본 사항을 정합니다. 예금주는 약정한 기간 동안 정해진 금액 범위 안에서 돈을 넣을 수 있습니다.",
  },
  {
    title: "딸깍 차곡 적금 특약",
    body: "우대 금리는 만기일까지 우대 조건을 지킨 경우에만 적용합니다. 조건을 지키지 못한 기간이 있으면 해당 우대 금리는 적용하지 않습니다.",
  },
  {
    title: "상품설명서",
    body: "이 상품은 12개월 동안 매월 1만 원부터 50만 원까지 넣는 적금입니다. 이자는 만기일에 한 번에 지급합니다.",
  },
];

export function render(state: string) {
  return (
    <>
      <TopBar title="적금 상품" left={<TopBarBackButton />} />
      {state === "정상" && <Detail />}
      {state === "기다림" && <Loading />}
      {state === "실패" && <LoadFailed />}
      {state === "이용 불가" && <Detail soldOut />}
    </>
  );
}

function Detail({ soldOut = false }: { soldOut?: boolean }) {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <>
      {/* 이용 불가(볼 수는 있음): Top bar 바로 아래 Banner로 이유를 알리고 하단 버튼을 다른 길로 바꾼다 */}
      {soldOut && <Banner tone="informative" description="판매가 끝난 적금이에요. 다른 적금을 둘러보세요." />}
      <main className="flex flex-1 flex-col">
        {/* 위쪽 요약: 상품 그림이 있어 제목 · 설명 가운데 → 그림 → 핵심 상자 */}
        <BodyTitle variant="page" align="center" title={PRODUCT.name} description={PRODUCT.description} />
        <section aria-label="상품 요약" className="flex flex-col gap-32 px-screen-margin">
          <ImageSlot label="적금 상품 그림" icon={<PiggyBank aria-hidden />} className="mx-auto aspect-square w-1/2" />
          <Card>
            <div className="flex flex-col">
              <ListItem variant="info" emphasis title="최고 금리" suffix={PRODUCT.maxRate} className="px-0" />
              <ListItem variant="info" title="기본 금리" suffix={PRODUCT.baseRate} className="px-0" />
            </div>
            <Divider />
            <div className="flex flex-col">
              <ListItem variant="info" title="기간" suffix={PRODUCT.term} className="px-0" />
              <ListItem variant="info" title="가입 대상" suffix={PRODUCT.target} className="px-0" />
              <ListItem variant="info" title="한 달에 넣는 돈" suffix={PRODUCT.monthly} className="px-0" />
            </div>
          </Card>
        </section>

        <Divider variant="thick" className="my-32" />

        {/* 자세한 정보 */}
        <section aria-labelledby="rate-info" className="flex flex-col">
          <BodyTitle variant="section" title="금리 정보" id="rate-info" />
          <ListItem variant="info" title="기본 금리" suffix={PRODUCT.baseRate} />
          {PREFERENTIAL.map((p) => (
            <ListItem key={p.label} variant="info" title={`우대 · ${p.label}`} suffix={p.value} />
          ))}
        </section>

        <section aria-labelledby="join-info" className="flex flex-col pt-32">
          <BodyTitle variant="section" title="가입 정보" id="join-info" />
          {JOIN_INFO.map((j) => (
            <ListItem key={j.label} variant="info" title={j.label} suffix={j.value} />
          ))}
        </section>

        {/* 유의사항(적고 꼭 확인할 내용) → 회색 카드, 약관은 한 줄 + 시트. 둘 사이에 구분선을 두지 않는다 */}
        <section aria-label="유의사항과 약관" className="flex flex-col pt-32">
          <div className="px-screen-margin">
            <Card variant="weak">
              <h3 className="text-label-base">유의사항</h3>
              {/* 점 4px(브라우저 기본 점 대신). 점 자리는 글자 첫 줄 높이만큼 잡고 가운데에 둔다 · 점 ~ 글자 8 */}
              <ul className="flex flex-col gap-8 text-body-md text-neutral-muted">
                {NOTICES.map((n) => (
                  <li key={n} className="flex gap-8">
                    <span aria-hidden className="flex h-(--typography-body-md-line-height) shrink-0 items-center">
                      <span className="size-4 rounded-full bg-current" />
                    </span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <ListItem title="약관 및 상품설명서" withArrow onClick={() => setTermsOpen(true)} className="mt-12" />
        </section>

        <BottomFixedSpacer />
      </main>

      <BottomFixed>{soldOut ? <Button>다른 적금 보기</Button> : <Button>가입하기</Button>}</BottomFixed>

      {/* 약관 · 상품설명서 본문은 한 시트에서 제목으로 나눈다. 시트 안에서 다른 시트를 열지 않는다 */}
      <BottomSheet open={termsOpen} onOpenChange={setTermsOpen} title="약관 및 상품설명서">
        <div className="flex flex-col gap-24">
          {DOCUMENTS.map((d) => (
            <section key={d.title} className="flex flex-col gap-8">
              <h3 className="text-label-base">{d.title}</h3>
              <p className="text-body-md text-neutral-muted">{d.body}</p>
            </section>
          ))}
        </div>
      </BottomSheet>
    </>
  );
}

// 기다림: Top bar · 하단 버튼은 그대로 두고, 본문 자리에 실제 내용과 같은 모양의 Skeleton
function Loading() {
  return (
    <>
      <main className="flex flex-1 flex-col" aria-busy="true" aria-label="상품 정보를 불러오는 중">
        <div className="flex flex-col items-center gap-6 px-screen-margin pt-40 pb-32">
          <Skeleton className="h-32 w-1/2" />
          <Skeleton className="h-20 w-3/4" />
        </div>
        <div className="flex flex-col gap-32 px-screen-margin">
          <Skeleton radius="lg" className="mx-auto aspect-square w-1/2" />
          {/* 핵심 상자: 같은 Card 안에 줄 모양 Skeleton(줄 높이 40에 맞춰 20 막대 + 사이 20) */}
          <Card>
            <div className="flex flex-col gap-20 py-10">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
            <Divider />
            <div className="flex flex-col gap-20 py-10">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          </Card>
        </div>
        <Divider variant="thick" className="my-32" />
        <div className="flex flex-col gap-12 px-screen-margin">
          <Skeleton className="h-24 w-1/3" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button disabled>가입하기</Button>
      </BottomFixed>
    </>
  );
}

// 실패(불러오기): 본문 자리 전체를 Result로. 하단 채움 버튼이 있는 화면이라 다시 시도는 outline md
function LoadFailed() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center pb-(--result-screen-lift-no-button)">
      <Result
        tone="critical"
        title="상품 정보를 불러오지 못했어요"
        description={"인터넷 연결을 확인하고\n다시 시도해 주세요"}
        action={
          <Button variant="outline" size="md">
            다시 시도
          </Button>
        }
      />
    </main>
  );
}
