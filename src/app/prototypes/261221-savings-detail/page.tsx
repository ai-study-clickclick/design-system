"use client";

// 브리프: briefs/261221-savings-detail.md · 화면 성격: 상세
// 상태 장면: 정상 · 기다림(내용 자리 Skeleton) · 실패(불러오기 실패) · 이용 불가(판매 종료, 내용은 보이고 Banner + 다른 길 버튼)

import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패", "이용 불가"] as const;

// 예시 값은 모두 지어낸 값이다
const PRODUCT = {
  name: "딸깍 월급 모으기 적금",
  summary: "월급날 자동이체로 차곡차곡 모아요",
  maxRate: "연 4.5%",
  baseRate: "연 2.5%",
};

const BONUS = [
  { label: "월급을 딸깍은행으로 받기", value: "+1.0%p" },
  { label: "자동이체로 12번 넣기", value: "+0.5%p" },
  { label: "딸깍은행 첫 적금", value: "+0.5%p" },
];

const INFO = [
  { label: "기간", value: "12개월" },
  { label: "한 달에 넣는 돈", value: "1만 원 ~ 50만 원" },
  { label: "가입 대상", value: "만 19세 이상 개인" },
  { label: "이자 받는 방식", value: "만기에 한 번에" },
  { label: "중도해지 이자", value: "연 0.5%" },
];

export default function SavingsDetailScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="적금 상품" left={<TopBarBackButton />} />
          {state === "정상" && <Detail />}
          {state === "기다림" && <Loading />}
          {state === "실패" && <Failed />}
          {state === "이용 불가" && <Detail soldOut />}
        </>
      )}
    </ScreenFrame>
  );
}

function Detail({ soldOut = false }: { soldOut?: boolean }) {
  return (
    <>
      {soldOut && <Banner tone="informative" description="판매가 끝난 적금이에요. 다른 적금을 둘러보세요." />}
      <main className="flex flex-1 flex-col">
        {/* 핵심 정보: 상품 이름 → 금리 */}
        <BodyTitle variant="page" title={PRODUCT.name} description={PRODUCT.summary} />
        <section aria-label="금리" className="px-screen-margin">
          <Card>
            <InfoList>
              <InfoRow label="최고 금리" value={PRODUCT.maxRate} emphasis />
              <InfoRow label="기본 금리" value={PRODUCT.baseRate} />
            </InfoList>
          </Card>
        </section>

        {/* 설명: 우대 금리 조건 */}
        <section aria-labelledby="bonus" className="flex flex-col pt-32">
          <BodyTitle variant="section" id="bonus" title="우대 금리 조건" />
          <InfoList className="px-screen-margin">
            {BONUS.map((b) => (
              <InfoRow key={b.label} label={b.label} value={b.value} />
            ))}
          </InfoList>
        </section>

        {/* 부가 정보: 기간 · 가입 조건 · 중도해지 이자 */}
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
        <div className="flex flex-col gap-6 px-screen-margin pt-40 pb-32">
          <Skeleton className="h-32 w-3/4" />
          <Skeleton className="h-24 w-1/2" />
        </div>
        <div className="px-screen-margin">
          <Card className="gap-12">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-24 w-full" />
          </Card>
        </div>
        {[3, 5].map((rows, n) => (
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
