"use client";

// v0.2: 보냈어요 제목 아래 받는 계좌(은행 + 계좌번호 전체), 하단 고정에 공유하기 추가(공유하기 3 · 확인 7)
// 브리프: briefs/261218-transfer-result.md · 화면 성격: 결과
// 상태 장면: 정상 · 기다림(처리 중) · 기다림(처리 대기) · 실패 · 이용 불가(한도 초과)
// 처리 중은 10초가 넘으면 실패 장면으로 바뀐다(docs/UX.md "로딩")

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Result } from "@/components/ui/result";
import { Spinner } from "@/components/ui/spinner";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";

export const STATES = ["정상", "기다림(처리 중)", "기다림(처리 대기)", "실패", "이용 불가(한도 초과)"] as const;

// 예시 값은 지어낸 값이다(송금 확인 화면과 같은 값)
const TRANSFER = { name: "박진영", amount: "3,000,000원", bank: "모아은행", number: "352-0187-6630-13" };

const SEND_TIMEOUT_MS = 10000;

export function render(state: string) {
  return (
    <>
      <TopBar title="송금" left={<TopBarCloseButton />} />
      {state === "정상" && <Done />}
      {state === "기다림(처리 중)" && <Sending />}
      {state === "기다림(처리 대기)" && <Pending />}
      {state === "실패" && <Failed />}
      {state === "이용 불가(한도 초과)" && <OverLimit />}
    </>
  );
}

// 본문 가운데보다 살짝 위에 둔다
function Center({ children, withBottom = false }: { children: React.ReactNode; withBottom?: boolean }) {
  return (
    <main className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift)">{children}</div>
      {withBottom && <BottomFixedSpacer />}
    </main>
  );
}

function ConfirmButton() {
  return (
    <BottomFixed>
      <Button>확인</Button>
    </BottomFixed>
  );
}

function Done() {
  return (
    <>
      <Center withBottom>
        <Result
          tone="positive"
          title={
            <>
              {TRANSFER.name}님에게
              <br />
              {TRANSFER.amount}을 보냈어요
            </>
          }
          description={`${TRANSFER.bank} ${TRANSFER.number}`}
        />
      </Center>
      {/* 공유하기를 누르면 기기 공유 창이 뜬다(이번에 만들지 않음). 비율은 사람이 고른 3:7 */}
      <BottomFixed ratio="3:7">
        <Button variant="secondary">공유하기</Button>
        <Button>확인</Button>
      </BottomFixed>
    </>
  );
}

// 처리 중: 본문 가운데 Spinner 하나 + 지금 하는 일 한 줄. 10초가 넘으면 실패로
function Sending() {
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), SEND_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);

  if (timedOut) return <Failed />;

  return (
    <Center>
      <div role="status" className="flex flex-col items-center gap-16">
        <Spinner size="md" label="보내는 중" />
        <p className="text-body-md text-neutral-muted">돈을 보내고 있어요</p>
      </div>
    </Center>
  );
}

function Pending() {
  return (
    <>
      <Center withBottom>
        <Result
          tone="neutral"
          title="송금을 기다리고 있어요"
          description={"은행 점검이 끝나면 보내고\n알림으로 알려 드릴게요"}
        />
      </Center>
      <ConfirmButton />
    </>
  );
}

function Failed() {
  return (
    <Center>
      <Result
        tone="critical"
        title="송금하지 못했어요"
        description="돈은 빠져나가지 않았어요"
        action={<Button size="md">다시 보내기</Button>}
      />
    </Center>
  );
}

function OverLimit() {
  return (
    <Center>
      <Result
        tone="neutral"
        title="오늘 보낼 수 있는 한도를 넘었어요"
        description="금액을 줄이면 보낼 수 있어요"
        action={<Button size="md">금액 바꾸기</Button>}
      />
    </Center>
  );
}
