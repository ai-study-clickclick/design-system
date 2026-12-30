"use client";

// 브리프: briefs/261230-lost-card-done.md
// 화면 성격: 완료 안내
// 상황: 돈, 유의사항, 위험한 행동
// 상태 장면: 정상

import { useRouter } from "next/navigation";
import { BulletInfo } from "@/components/ui/bullet-info";
import { Button } from "@/components/ui/button";
import { Card, CardRows } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TopBar } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

export default function Page() {
  const router = useRouter();
  return (
    <ScreenFrame>
      {/* 아래에 나가는 버튼("다음에")이 있어 뒤로가기 · 닫기를 두지 않는다 */}
      <TopBar />
      <main className="flex flex-1 flex-col px-screen-margin pt-40">
        <Result
          title={
            <>
              잃어버린 카드를
              <br />
              멈췄어요
            </>
          }
          description="이제 이 카드로 결제되지 않아요"
        />
        <Card variant="weak" level="main" className="mt-32">
          <CardRows>
            <ListItem variant="info" title="멈춘 카드" suffix="딸깍 체크카드 (끝자리 5678)" />
            <ListItem variant="info" title="신고한 때" suffix="12월 30일 오후 2시 5분" />
            <ListItem variant="info" title="접수 번호" suffix="20261230-0417" />
            <Divider />
            <ListItem variant="info" emphasis title="함께 멈춘 자동 결제" suffix="4건" />
          </CardRows>
        </Card>
        <BulletInfo className="mt-12" items={[{ text: "카드를 찾으면 앱에서 신고를 풀 수 있어요" }]} />
        <BottomFixedSpacer />
      </main>
      <BottomFixed ratio="3:7">
        <Button variant="secondary" onClick={() => router.push("/prototypes")}>
          다음에
        </Button>
        {/* 새 카드 신청 화면은 이번에 만들지 않아 눌러도 이동하지 않는다 */}
        <Button>새 카드 신청</Button>
      </BottomFixed>
    </ScreenFrame>
  );
}
