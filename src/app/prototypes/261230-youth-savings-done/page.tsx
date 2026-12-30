"use client";

// 브리프: briefs/261230-youth-savings-done.md
// 화면 성격: 완료 안내
// 상황: 계좌, 돈
// 상태 장면: 정상

import { BulletInfo } from "@/components/ui/bullet-info";
import { Button } from "@/components/ui/button";
import { Card, CardRows } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TopBar } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

// 예시 값은 모두 지어낸 값이다
export default function YouthSavingsDoneScreen() {
  return (
    <ScreenFrame>
      <TopBar />
      <main className="flex flex-1 flex-col px-screen-margin">
        <Result
          className="pt-40 pb-32"
          title={
            <>
              청년 미래 적금을
              <br />
              만들었어요
            </>
          }
          description="자동이체를 걸면 첫 달부터 알아서 넣어 드려요"
        />
        <Card variant="weak" level="main">
          <CardRows>
            <ListItem variant="info" title="계좌번호" suffix="딸깍은행 1002-381-554821" />
            <ListItem variant="info" title="만기일" suffix="2029.12.30" />
            <ListItem variant="info" title="금리" suffix="연 5%" />
            <ListItem variant="info" title="정부 기여금" suffix="넣은 돈의 6%" />
            <Divider />
            <ListItem variant="info" emphasis title="만기 예상 금액" suffix="20,467,500원" />
          </CardRows>
        </Card>
        <BulletInfo className="mt-12" items={[{ text: "한 달 최대 금액인 500,000원씩 36번 넣었을 때 금액이에요" }]} />
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button variant="secondary">다음에</Button>
        <Button>자동이체 걸기</Button>
      </BottomFixed>
    </ScreenFrame>
  );
}
