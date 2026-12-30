"use client";

// v0.9: 상품안내 불릿을 내용에만 · 제목 label-base로 위계 · 긴 설명 줄 추가 / 금리 표 가운데 정렬 · 라운드 없음 · 최고 금리 굵게 뺌 / 심의필 label-sm · fg.neutral-subtle, 기간은 줄바꿈
// 브리프: briefs/261221-savings-detail.md · 화면 성격: 상세
// 상태 장면: 정상 · 기다림(내용 자리 Skeleton) · 실패(불러오기 실패) · 이용 불가(판매 종료, 내용은 보이고 Banner + 다른 길 버튼)

import { useState } from "react";
import { PiggyBank, Share2 } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton, TopBarIconButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { ImageSlot } from "../image-slot";
import { RateTable } from "./rate-table";

export const STATES = ["정상", "기다림", "실패", "이용 불가"] as const;

// 예시 값은 모두 지어낸 값이다
const PRODUCT = {
  name: "딸깍 월급 모으기 적금",
  summary: "월급날 자동이체로 차곡차곡 모아요",
  rate: "연 2.5% ~ 4.5%",
  baseRate: "연 2.5%",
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

// 상품안내 시트. 제목 아래 불릿 내용. 값은 짧은 명사로, 설명이 필요하면 "~해요" 문장을 한 줄 더한다
const INFO = [
  { label: "가입 대상", lines: ["만 19세 이상 개인"] },
  { label: "신청 한도", lines: ["1인 최대 600만 원"] },
  { label: "예금 종류", lines: ["정기적금"] },
  { label: "개설 제한", lines: ["1인 1계좌", "이미 이 적금이 있으면 새로 만들 수 없어요."] },
  { label: "납입 방식", lines: ["매월 자동이체", "자동이체 날짜는 가입할 때 골라요."] },
  { label: "월 저축 금액", lines: ["1만 원 ~ 50만 원"] },
  { label: "연간 저축 금액", lines: ["12만 원 ~ 600만 원"] },
  { label: "계약 기간", lines: ["12개월"] },
  { label: "이자 받는 방식", lines: ["만기에 한 번에"] },
  { label: "중도해지 이자", lines: ["연 0.5%", "만기 전에 해지하면 처음 금리 대신 이 이자를 받아요."] },
];

// 지어낸 심의필 번호
const COMPLIANCE = "준법감시인 심의필 제2026-1234호\n(2026.12.01 ~ 2027.11.30)";

// 일반 화면 안의 짧은 조건 요약이라 "~해요"로 쓴다(docs/WRITING.md "정확해야 하는 화면")
const NOTICE = [
  "만기 전에 해지하면 처음 금리 대신 중도해지 이자(연 0.5%)를 받아요.",
  "우대 금리는 만기 전날까지 조건을 채웠을 때만 더해 줘요.",
  "만기가 지난 뒤 찾지 않은 돈에는 연 0.1% 이자를 줘요.",
  "이자에서 세금을 떼고 드려요.",
];

// 약관 및 상품설명서 시트의 문서 목록. 문서 화면은 이번에 만들지 않는다(브리프 scope)
const DOCS = ["적금 기본약관", "딸깍 월급 모으기 적금 특약", "상품설명서"];

export function render(state: string) {
  return (
    <>
      <TopBar
        title="적금 상품"
        left={<TopBarBackButton />}
        right={
          <TopBarIconButton aria-label="공유하기">
            <Share2 aria-hidden />
          </TopBarIconButton>
        }
      />
      {state === "정상" && <Detail />}
      {state === "기다림" && <Loading />}
      {state === "실패" && <Failed />}
      {state === "이용 불가" && <Detail soldOut />}
    </>
  );
}

type Sheet = "rate" | "info" | "notice" | "docs" | null;

function Detail({ soldOut = false }: { soldOut?: boolean }) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const close = (open: boolean) => !open && setSheet(null);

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

        {/* 아래 영역: 누르면 Bottom sheet */}
        <Divider variant="thick" />
        <section aria-label="더 알아보기" className="flex flex-col py-8">
          <ListItem size="md" title="상품안내" withArrow onClick={() => setSheet("info")} />
          <ListItem size="md" title="금리정보" withArrow onClick={() => setSheet("rate")} />
          <ListItem size="md" title="유의사항" withArrow onClick={() => setSheet("notice")} />
          <ListItem size="md" title="약관 및 상품설명서" withArrow onClick={() => setSheet("docs")} />
        </section>
        <p className="px-screen-margin pt-16 text-label-sm whitespace-pre-line text-neutral-subtle">{COMPLIANCE}</p>
        <BottomFixedSpacer />
      </main>

      <BottomFixed>
        <Button>{soldOut ? "다른 적금 보기" : "가입하기"}</Button>
      </BottomFixed>

      <BottomSheet open={sheet === "rate"} onOpenChange={close} title="금리정보">
        <RateTable
          center
          head={["구분", "금리"]}
          rows={[
            { label: "기본 금리", value: PRODUCT.baseRate },
            ...BONUS.map((b) => ({ label: b.label, value: b.value })),
            { label: "최고 금리", value: "연 4.5%" },
          ]}
        />
      </BottomSheet>

      <BottomSheet open={sheet === "info"} onOpenChange={close} title="상품안내">
        <div className="flex flex-col gap-20">
          {INFO.map((i) => (
            <section key={i.label} className="flex flex-col gap-4">
              <h3 className="text-label-base text-neutral">{i.label}</h3>
              <ul className="flex list-disc flex-col gap-4 pl-20 text-body-md text-neutral-muted">
                {i.lines.map((l) => (
                  <li key={l} className="break-keep">
                    {l}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === "notice"} onOpenChange={close} title="유의사항">
        <ul className="flex list-disc flex-col gap-8 pl-20 text-body-md text-neutral-muted">
          {NOTICE.map((n) => (
            <li key={n} className="break-keep">
              {n}
            </li>
          ))}
        </ul>
      </BottomSheet>

      {/* 문서를 누르면 문서 화면으로 간다(이번에 만들지 않음) */}
      <BottomSheet open={sheet === "docs"} onOpenChange={close} title="약관 및 상품설명서">
        <ul className="-mx-(--bottom-sheet-padding) flex flex-col gap-4">
          {DOCS.map((d) => (
            <li key={d}>
              <ListItem size="md" title={d} withArrow onClick={() => {}} />
            </li>
          ))}
        </ul>
      </BottomSheet>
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
        <div className="flex flex-col gap-24 px-screen-margin py-24">
          {["w-1/4", "w-1/4", "w-1/4", "w-1/2"].map((w, i) => (
            <Skeleton key={i} className={`h-24 ${w}`} />
          ))}
        </div>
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
