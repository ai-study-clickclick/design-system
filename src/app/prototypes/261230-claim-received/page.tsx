"use client";

// 브리프: briefs/261230-claim-received.md
// 화면 성격: 완료 안내
// 상황: 돈, 계좌, 유의사항
// 상태 장면: 정상

import { BulletInfo, BulletStrong } from "@/components/ui/bullet-info";
import { Button } from "@/components/ui/button";
import { Card, CardRows } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TopBar } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

export default function Page() {
  return (
    <ScreenFrame>
      {/* 아래에 나가는 버튼("홈으로")이 있어 뒤로가기 · 닫기를 두지 않는다 */}
      <TopBar />
      <main className="flex flex-1 flex-col px-screen-margin pt-40">
        <Result
          title={
            <>
              보험금을
              <br />
              청구했어요
            </>
          }
          description={
            <>
              심사를 마치면 <BulletStrong>12월 17일까지</BulletStrong> 입금해 드려요
            </>
          }
        />
        <Card variant="weak" level="main" className="mt-32">
          <CardRows>
            <ListItem variant="info" title="진료받은 병원" suffix="딸깍정형외과" />
            <ListItem
              variant="info"
              title="입금 계좌"
              className="items-start"
              suffix={
                <>
                  딸깍은행 123-456-789012
                  <br />
                  <span className="text-neutral-muted">생활비 통장</span>
                </>
              }
            />
            <Divider />
            <ListItem variant="info" emphasis title="청구한 금액" suffix="128,000원" />
          </CardRows>
        </Card>
        <BulletInfo
          className="mt-12"
          items={[{ text: "심사 결과에 따라 실제로 받는 금액이 달라질 수 있어요" }, { text: "서류가 부족하면 문자로 알려 드려요" }]}
        />
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button variant="secondary">홈으로</Button>
        <Button>진행 상황 보기</Button>
      </BottomFixed>
    </ScreenFrame>
  );
}
