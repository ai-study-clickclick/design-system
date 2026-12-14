"use client";

// 브리프: briefs/261210-savings-cancel.md · 화면 성격: 입력
// 상태 장면: 정상 · 기다림(받을 계좌 확인 중 → 적금 정보 확인 중) · 실패(받을 계좌 문제, 해지 결과 화면이 범위 밖이라 이 화면에서 보여 줌)

import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { TextButton } from "@/components/ui/text-button";
import { TooltipBubble } from "@/components/ui/tooltip";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
const SAVINGS = {
  name: "딸깍 월급 모으기 적금",
  deposited: "2,400,000원",
  earlyInterest: "6,000원",
  payout: "2,406,000원",
  lostInterest: "42,000원",
};

type Account = { id: string; bank: string; number: string; name: string };

const ACCOUNTS: Account[] = [
  { id: "linked", bank: "딸깍은행", number: "1002-381-554821", name: "입출금 통장" },
  { id: "living", bank: "딸깍은행", number: "1002-920-771093", name: "생활비 통장" },
  { id: "salary", bank: "모아은행", number: "352-0187-6630-13", name: "월급 통장" },
];

const LOADING_STEPS = ["받을 계좌를 확인하고 있어요", "적금 정보를 확인하고 있어요"];

export default function SavingsCancelScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="적금 해지" left={<TopBarBackButton />} />
          {state === "정상" && <CancelForm />}
          {state === "기다림" && <CancelForm loading />}
          {state === "실패" && <CancelForm accountError="거래가 멈춘 계좌라 다른 계좌를 골라 주세요" />}
        </>
      )}
    </ScreenFrame>
  );
}

function CancelForm({ loading = false, accountError }: { loading?: boolean; accountError?: string }) {
  const [accountId, setAccountId] = useState("linked");
  const [error, setError] = useState(accountError);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <main className="flex flex-1 flex-col">
        <BodyTitle variant="page" title={`${SAVINGS.name}을\n해지할게요`} />

        {/* 보여 주는 영역: 계산에 들어가는 값 → 구분선 → 결과(받는 돈) */}
        <section aria-label="해지하면 받는 돈" className="flex flex-col gap-16 px-screen-margin">
          <InfoList>
            <InfoRow label="지금까지 넣은 돈" value={SAVINGS.deposited} />
            <InfoRow label="중도해지 이자" value={`+${SAVINGS.earlyInterest}`} />
          </InfoList>
          <Divider />
          {/* 받는 돈 아래 12에 줄어드는 이자를 늘 보이는 말풍선으로 강조. 꼬리는 금액 쪽(오른쪽) */}
          <div className="flex flex-col gap-12">
            <InfoList>
              <InfoRow label="해지하면 받는 돈" value={SAVINGS.payout} emphasis />
            </InfoList>
            <TooltipBubble className="self-end rounded-sm" title={`만기까지 두면 이자를 ${SAVINGS.lostInterest} 더 받을 수 있어요`} />
          </div>
        </section>

        <Divider variant="thick" className="mt-32" />

        {/* 고르는 영역: 받을 계좌(기본값이 있고 바꿀 수 있는 값이라 카드형 선택) */}
        <section aria-labelledby="payout-account" className="flex flex-col pt-32">
          <BodyTitle variant="section" title="받을 계좌" id="payout-account" />
          <div className="flex flex-col gap-8 px-screen-margin">
            <Select
              id="payout-account-select"
              variant="card"
              sheetTitle="받을 계좌를 골라 주세요"
              options={ACCOUNTS.map((a) => ({
                value: a.id,
                icon: <BankAvatar bank={a.bank} />,
                label: `${a.bank} ${a.number}`,
                description: a.name,
              }))}
              value={accountId}
              onValueChange={(v) => {
                setAccountId(v);
                setError(undefined);
              }}
              disabled={loading}
              invalid={Boolean(error)}
              errorMessage={error}
            />
            {loading && <LoadingStep />}
          </div>
        </section>
        <BottomFixedSpacer layout="stack" />
      </main>

      <BottomFixed layout="stack">
        <Button loading={loading} onClick={() => setConfirmOpen(true)}>
          해지하기
        </Button>
        <TextButton disabled={loading}>다음에 할게요</TextButton>
      </BottomFixed>

      <Modal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="적금을 해지할까요?"
        description={`이자를 ${SAVINGS.lostInterest} 덜 받아요. 해지하면 되돌릴 수 없어요.`}
      >
        <ModalFooter>
          <ModalCancel asChild>
            <Button variant="secondary" size="md">
              취소
            </Button>
          </ModalCancel>
          <ModalAction asChild>
            <Button variant="critical" size="md">
              해지하기
            </Button>
          </ModalAction>
        </ModalFooter>
      </Modal>
    </>
  );
}

// 은행 로고 자리: DESIGN.md Avatar 규칙대로 이름 첫 글자 + 이름으로 정한 색 5종(bg.<톤>-tint + fg.<톤>-contrast)
const AVATAR_TONES = [
  "bg-brand-tint text-brand-contrast",
  "bg-informative-tint text-informative-contrast",
  "bg-positive-tint text-positive-contrast",
  "bg-warning-tint text-warning-contrast",
  "bg-critical-tint text-critical-contrast",
];

function BankAvatar({ bank }: { bank: string }) {
  let sum = 0;
  for (const ch of bank) sum += ch.charCodeAt(0);
  const tone = AVATAR_TONES[sum % AVATAR_TONES.length];
  return (
    <Avatar
      size="sm"
      aria-label={bank}
      fallback={<span className={cn("flex size-full items-center justify-center text-label-md", tone)}>{bank.slice(0, 1)}</span>}
    />
  );
}

// 기다림: 처리 중 표시는 버튼 안 Spinner 하나, 지금 하는 일은 계좌 카드 아래 한 줄로 차례로 알린다
function LoadingStep() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % LOADING_STEPS.length), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p role="status" className="text-caption font-medium text-neutral-subtle">
      {LOADING_STEPS[step]}
    </p>
  );
}
