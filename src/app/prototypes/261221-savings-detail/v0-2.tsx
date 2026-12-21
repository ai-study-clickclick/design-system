"use client";

// v0.2: 위 영역(가운데 정렬 제목 · 설명 · 이미지 자리 · 핵심 상자) / 아래 영역(우대 금리 · 상품 정보)을 Divider thick으로 나눔. 상자 안은 금리 한 줄 + 기간 · 가입 대상 · 한 달에 넣는 돈 묶음
// 브리프: briefs/261221-savings-detail.md · 화면 성격: 상세
// 상태 장면: 정상 · 기다림(내용 자리 Skeleton) · 실패(불러오기 실패) · 이용 불가(판매 종료, 내용은 보이고 Banner + 다른 길 버튼)

import { PiggyBank } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { ImageSlot } from "../image-slot";

export const STATES = ["정상", "기다림", "실패", "이용 불가"] as const;

// 예시 값은 모두 지어낸 값이다
const PRODUCT = {
  name: "딸깍 월급 모으기 적금",
  summary: "월급날 자동이체로 차곡차곡 모아요",
  rate: "연 2.5% ~ 4.5%",
};

// 핵심 상자의 두 번째 묶음
const KEY_INFO = [
  { label: "기간", value: "12개월" },
  { label: "가입 대상", value: "만 19세 이상 개인" },
  { label: "한 달에 넣는 돈", value: "1만 원 ~ 50만 원" },
];

const BONUS = [
  { label: "월급을 딸깍은행으로 받기", value: "+1.0%p" },
  { label: "자동이체로 12번 넣기", value: "+0.5%p" },
  { label: "딸깍은행 첫 적금", value: "+0.5%p" },
];

const INFO = [
  { label: "기본 금리", value: "연 2.5%" },
  { label: "이자 받는 방식", value: "만기에 한 번에" },
  { label: "중도해지 이자", value: "연 0.5%" },
];

export function render(state: string) {
  return (
    <>
      <TopBar title="적금 상품" left={<TopBarBackButton />} />
      {state === "정상" && <Detail />}
      {state === "기다림" && <Loading />}
      {state === "실패" && <Failed />}
      {state === "이용 불가" && <Detail soldOut />}
    </>
  );
}

function Detail({ soldOut = false }: { soldOut?: boolean }) {
  return (
    <>
      {soldOut && <Banner tone="informative" description="판매가 끝난 적금이에요. 다른 적금을 둘러보세요." />}
      <main className="flex flex-1 flex-col">
        {/* 위 영역: 제목 · 설명 → 이미지 자리 → 핵심 상자 */}
        <section aria-label="상품 요약" className="flex flex-col pb-32">
          <BodyTitle variant="page" title={PRODUCT.name} description={PRODUCT.summary} className="items-center text-center" />
          <div className="flex justify-center px-screen-margin pb-32">
            <ImageSlot label="적금 상품 그림" icon={<PiggyBank aria-hidden />} className="aspect-square w-1/2" />
          </div>
          <div className="px-screen-margin">
            <Card>
              <InfoList>
                <InfoRow label="금리" value={PRODUCT.rate} emphasis />
              </InfoList>
              <Divider />
              <InfoList>
                {KEY_INFO.map((i) => (
                  <InfoRow key={i.label} label={i.label} value={i.value} />
                ))}
              </InfoList>
            </Card>
          </div>
        </section>

        <Divider variant="thick" />

        {/* 아래 영역: 우대 금리 조건 → 상품 정보 */}
        <section aria-labelledby="bonus" className="flex flex-col pt-32">
          <BodyTitle variant="section" id="bonus" title="우대 금리 조건" />
          <InfoList className="px-screen-margin">
            {BONUS.map((b) => (
              <InfoRow key={b.label} label={b.label} value={b.value} />
            ))}
          </InfoList>
        </section>

        <section aria-labelledby="info" className="flex flex-col pt-32">
          <BodyTitle variant="section" id="info" title="상품 정보" />
          <InfoList className="px-screen-margin">
            {INFO.map((i) => (
              <InfoRow key={i.label} label={i.label} value={i.value} />
            ))}
          </InfoList>
        </section>
        <BottomFixedSpacer />
      </main>

      <BottomFixed>
        <Button>{soldOut ? "다른 적금 보기" : "가입하기"}</Button>
      </BottomFixed>
    </>
  );
}

// 기다림: 처음 불러올 때 내용과 같은 모양의 자리를 Skeleton으로 보여 준다. 가입하기는 누를 수 없다
function Loading() {
  return (
    <>
      <main className="flex flex-1 flex-col" aria-busy>
        <div className="flex flex-col pb-32">
          <div className="flex flex-col items-center gap-6 px-screen-margin pt-40 pb-32">
            <Skeleton className="h-32 w-3/4" />
            <Skeleton className="h-24 w-1/2" />
          </div>
          <div className="flex justify-center px-screen-margin pb-32">
            <Skeleton className="aspect-square w-1/2" />
          </div>
          <div className="px-screen-margin">
            <Card className="gap-12">
              <Skeleton className="h-28 w-full" />
              <Divider />
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </Card>
          </div>
        </div>
        <Divider variant="thick" />
        {[3, 3].map((rows, n) => (
          <div key={n} className="flex flex-col gap-12 px-screen-margin pt-32">
            <Skeleton className="h-24 w-1/3" />
            {Array.from({ length: rows }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ))}
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button disabled>가입하기</Button>
      </BottomFixed>
    </>
  );
}

// 실패: 본문 자리에 무엇이 안 됐는지 + 다시 시도. 보여 줄 상품이 없어 가입하기는 두지 않는다
function Failed() {
  return (
    <main className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">
      <Result
        tone="critical"
        title="상품 정보를 불러오지 못했어요"
        description={"잠시 문제가 생겼어요.\n조금 뒤에 다시 시도해 주세요."}
        action={
          <Button variant="outline" size="md">
            다시 시도
          </Button>
        }
      />
    </main>
  );
}
