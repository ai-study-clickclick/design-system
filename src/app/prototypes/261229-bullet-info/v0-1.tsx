"use client";

// 블릿 인포 스타일 견본. 실제 화면이 아니라 컴포넌트 모양을 정하려고 긴 목록을 채운 것이다. 내용은 예시다

import { Card } from "@/components/ui/card";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BulletInfo, BulletStrong, type BulletInfoItem } from "./bullet-info-v0-1";

const ITEMS: BulletInfoItem[] = [
  { text: "매달 500,000원씩 넣었을 때 금액이에요" },
  { text: "만기 전에 해지하면 약속한 금리보다 낮은 이자를 받고, 정부 기여금은 받을 수 없어요", emphasis: true },
  {
    text: "정부 기여금은 넣은 돈에 맞춰 매달 쌓여요",
    children: ["한 달에 500,000원까지 넣은 돈만 계산해요", "소득이 바뀌면 다음 해부터 기여금 비율이 달라질 수 있어요"],
  },
  { text: <>자동이체는 <BulletStrong>매달 25일 오전 9시</BulletStrong>에 빠져나가요</> },
  {
    text: "자동이체가 안 되는 때가 있어요",
    children: ["통장 잔액이 모자랄 때", <>하루에 보낼 수 있는 돈을 <BulletStrong>모두 썼을 때</BulletStrong></>, "연결한 계좌를 해지했을 때"],
  },
  { text: "넣지 못한 달이 있어도 계좌는 그대로 유지돼요" },
  { text: "이자에는 세금이 붙지 않아요" },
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
        <BulletInfo items={ITEMS.slice(0, 4)} />
      </Card>
    </main>
  </>
);
