"use client";

// 브리프: briefs/261223-account-open-done.md · 화면 성격: 완료 안내
// 상태 장면: 정상

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

// 예시 값은 지어낸 값이다
const ACCOUNT = { bank: "딸깍은행", number: "1002-381-554821", name: "입출금 통장" };

export default function AccountOpenDoneScreen() {
  return (
    <ScreenFrame
      versions={[
        {
          name: "v0.1",
          author: "Claude · 요청 1nah",
          createdAt: "26.12.23 08:44",
          render: () => (
            <>
              <TopBar title="계좌 개설" left={<TopBarCloseButton />} />
              <main className="flex flex-1 flex-col">
                <div className="flex flex-1 flex-col justify-center gap-32 px-screen-margin pb-(--result-screen-lift)">
                  <Result title="계좌를 만들었어요" />
                  <Card>
                    <ListItem className="p-0" title={`${ACCOUNT.bank} ${ACCOUNT.number}`} description={ACCOUNT.name} />
                  </Card>
                </div>
                <BottomFixedSpacer />
              </main>
              <BottomFixed>
                <Button>입금하러 가기</Button>
              </BottomFixed>
            </>
          ),
        },
      ]}
    />
  );
}
