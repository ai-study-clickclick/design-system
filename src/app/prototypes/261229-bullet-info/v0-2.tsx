"use client";

// 블릿 인포 스타일 견본. 실제 화면이 아니라 컴포넌트 모양을 정하려고 긴 목록을 채운 것이다. 내용은 예시다

import { Card } from "@/components/ui/card";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BulletInfo, BulletStrong, type BulletInfoItem } from "./bullet-info-v0-2";

const ITEMS: BulletInfoItem[] = [
  { text: "매달 500,000원씩 넣었을 때 금액이에요" },
  { text: "한 사람이 계좌를 하나만 만들 수 있어요", tone: "neutral" },
  { text: "자동이체를 등록하면 금리를 0.5%p 더 받아요", tone: "brand" },
  { text: "만기 전에 해지하면 정부 기여금을 받을 수 없어요", tone: "critical" },
  {
    text: "정부 기여금은 넣은 돈에 맞춰 매달 쌓여요",
    children: ["한 달에 500,000원까지 넣은 돈만 계산해요", "소득이 바뀌면 다음 해부터 기여금 비율이 달라질 수 있어요"],
  },
  { text: <>자동이체는 <BulletStrong>매달 25일 오전 9시</BulletStrong>에 빠져나가요</> },
  { text: <>만기까지 넣으면 <BulletStrong tone="brand">최대 연 5%</BulletStrong>를 받을 수 있어요</> },
  {
    text: "이런 때는 계좌가 해지될 수 있어요",
    children: ["가입 조건이 사실과 다를 때", <><BulletStrong tone="critical">6달 이상</BulletStrong> 돈을 넣지 않았을 때</>],
  },
  { text: "한두 달 넣지 못해도 계좌는 그대로 유지돼요" },
];

export const render = () => (
  <>
    <TopBar left={<TopBarBackButton />} title="블릿 인포" />
    <main className="flex flex-1 flex-col gap-32 px-screen-margin pt-20 pb-32">
      <section aria-label="흰 배경">
        <BulletInfo items={ITEMS} />
      </section>
      <Card variant="weak" className="rounded-lg">
        <h2 className="text-label-base">유의사항</h2>
        <BulletInfo items={ITEMS.slice(0, 7)} surface="weak" />
      </Card>
    </main>
  </>
);
