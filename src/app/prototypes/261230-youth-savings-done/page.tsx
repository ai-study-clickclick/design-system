"use client";

// 브리프: briefs/261230-youth-savings-done.md
// 화면 성격: 완료 안내
// 상태 장면: 정상 하나(docs/PATTERNS.md "화면 성격별 상태 장면")
// 아래에 나가는 버튼("다음에 할게요")이 있어 Top bar에 닫기를 두지 않는다(docs/PATTERNS.md "화면 성격별 본문과 주요 행동")

import { BulletInfo } from "@/components/ui/bullet-info";
import { Button } from "@/components/ui/button";
import { Card, CardRows } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TextButton } from "@/components/ui/text-button";
import { TopBar } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

export default function Page() {
  return (
    <ScreenFrame>
      <TopBar />
      <main className="flex flex-1 flex-col px-screen-margin pt-40">
        <Result
          title={
            <>
              청년 미래 적금을
              <br />
              만들었어요
            </>
          }
          description="자동이체를 걸면 첫 달 돈부터 넣을 수 있어요"
        />
        <Card variant="weak" level="main" className="mt-32">
          <CardRows>
            <ListItem variant="info" title="계좌번호" suffix="딸깍은행 123-456-789012" />
            <ListItem variant="info" title="만기일" suffix="2029년 12월 30일" />
            <ListItem variant="info" title="한 달에 넣을 수 있는 돈" suffix="최대 500,000원" />
            <ListItem variant="info" title="금리" suffix="연 5%" highlight />
            <ListItem variant="info" title="정부 기여금" suffix="넣은 돈의 6%" />
            <Divider />
            <ListItem variant="info" emphasis title="만기 예상 금액" suffix="20,467,500원" />
          </CardRows>
        </Card>
        <BulletInfo className="mt-12" items={[{ text: "매달 500,000원씩 36번 넣었을 때 금액이에요" }]} />
        <div aria-hidden className="h-24 shrink-0" />
        <BottomFixedSpacer layout="stack" />
      </main>
      <BottomFixed layout="stack">
        <Button>자동이체 걸기</Button>
        <TextButton>다음에 할게요</TextButton>
      </BottomFixed>
    </ScreenFrame>
  );
}
