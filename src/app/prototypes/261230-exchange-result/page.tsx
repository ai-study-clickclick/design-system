"use client";

// 브리프: briefs/261230-exchange-result.md
// 화면 성격: 결과
// 상황: 돈, 시간 제한
// 상태 장면: 정상 · 기다림(10초가 지나면 환전했는지 확인 중) · 실패 · 이용 불가(하루 한도 초과)

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardRows } from "@/components/ui/card";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Spinner } from "@/components/ui/spinner";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패", "이용 불가"] as const;

// 환전 결과를 기다리는 최대 시간(밀리초)
const WAIT_LIMIT_MS = 10000;

export default function ExchangeResultScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="환전" right={<TopBarCloseButton />} />
          {state === "정상" && <Done />}
          {state === "기다림" && <Waiting />}
          {state === "실패" && <Failed />}
          {state === "이용 불가" && <OverLimit />}
        </>
      )}
    </ScreenFrame>
  );
}

// 예시 값은 모두 지어낸 값이다. 50,000엔 ÷ 100 × 925원 = 462,500원
function Done() {
  return (
    <>
      <main className="flex flex-1 flex-col gap-32 px-screen-margin pt-nav-to-large-title">
        <Result title="50,000엔으로 바꿨어요" description="외화 지갑에 넣었어요" />
        <Card>
          <CardRows>
            <ListItem variant="info" title="낸 돈" suffix="462,500원" />
            <ListItem variant="info" title="적용한 환율" suffix="100엔에 925원" />
            <ListItem variant="info" title="환전한 시간" suffix="12월 30일 오후 3시 5분" />
          </CardRows>
        </Card>
        <BottomFixedSpacer />
      </main>
      <WalletButton />
    </>
  );
}

function Waiting() {
  const [late, setLate] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLate(true), WAIT_LIMIT_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <StateBody>
        {late ? (
          // 돈이 나갔는지 모르므로 실패라고 하거나 "다시 시도"를 주지 않는다. 두 번 환전할 수 있다(docs/UX.md "로딩"의 송금 예외를 따름)
          <Result tone="neutral" role="status" title="환전했는지 확인하고 있어요" description={"다시 환전하기 전에\n외화 지갑을 확인해 주세요"} />
        ) : (
          <div role="status" className="flex flex-col items-center gap-24 text-center">
            <Spinner aria-hidden />
            <p className="text-title-lg text-neutral">엔화로 바꾸고 있어요</p>
          </div>
        )}
      </StateBody>
      <WalletButton disabled={!late} />
    </>
  );
}

function Failed() {
  const [retrying, setRetrying] = useState(false);
  if (retrying) return <Waiting />;
  return (
    <StateBody withoutButton>
      <Result
        tone="critical"
        title="엔화로 바꾸지 못했어요"
        description={"돈은 빠져나가지 않았어요.\n조금 뒤에 다시 시도해 주세요."}
        action={
          <Button size="md" onClick={() => setRetrying(true)}>
            다시 시도
          </Button>
        }
      />
    </StateBody>
  );
}

// "금액 바꾸기"를 누르면 가는 금액 입력 화면은 이번에 만들지 않는다
function OverLimit() {
  return (
    <StateBody withoutButton>
      <Result
        tone="neutral"
        title={<span className="whitespace-pre-line">{"하루 한도를 넘어서\n환전하지 못했어요"}</span>}
        description="오늘은 300,000원까지 더 바꿀 수 있어요"
        action={<Button size="md">금액 바꾸기</Button>}
      />
    </StateBody>
  );
}

// 본문 자리 전체를 쓰는 상태. 가운데보다 살짝 위에 둔다(DESIGN.md 컴포넌트 값 Result)
function StateBody({ withoutButton, children }: { withoutButton?: boolean; children: React.ReactNode }) {
  return (
    <>
      <main className={`flex flex-1 flex-col justify-center px-screen-margin ${withoutButton ? "pb-(--result-screen-lift-no-button)" : "pb-(--result-screen-lift)"}`}>{children}</main>
      {!withoutButton && <BottomFixedSpacer />}
    </>
  );
}

function WalletButton({ disabled }: { disabled?: boolean }) {
  return (
    <BottomFixed>
      <Button disabled={disabled}>외화 지갑 보기</Button>
    </BottomFixed>
  );
}
