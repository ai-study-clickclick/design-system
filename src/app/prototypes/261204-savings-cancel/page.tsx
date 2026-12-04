"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

// 브리프: briefs/261204-savings-cancel.md · 화면 성격: 입력
// 상태 장면: 정상 · 기다림(받을 계좌 확인 중 → 적금 확인 중) · 실패(받을 계좌 문제)
const STATES = ["정상", "기다림", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
const SAVINGS = {
  name: "딸깍 월급 모으기 적금",
  deposited: "2,400,000원",
  earlyInterest: "6,000원",
  payout: "2,406,000원",
  lostInterest: "42,000원",
};

const ACCOUNTS = [
  { value: "linked", label: "딸깍 입출금통장 ··· 4821" },
  { value: "sub", label: "딸깍 생활비통장 ··· 1093" },
];

const STEPS = ["받을 계좌를 확인하고 있어요", "적금 정보를 확인하고 있어요"];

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

// 적금 이름 → 해지하면 받는 돈(강조) · 넣은 돈 · 중도해지 이자 · 줄어드는 이자 → 받을 계좌 → 하단 고정 "해지하기"
function CancelForm({ loading = false, accountError }: { loading?: boolean; accountError?: string }) {
  const [account, setAccount] = useState(accountError ? "sub" : "linked");
  const [error, setError] = useState(accountError);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <main className="flex flex-1 flex-col">
        <h2 className="px-screen-margin pt-8 pb-16 text-title-md text-neutral">{SAVINGS.name}</h2>
        <InfoList className="px-screen-margin">
          <InfoRow label="해지하면 받는 돈" value={SAVINGS.payout} emphasis />
          <InfoRow label="지금까지 넣은 돈" value={SAVINGS.deposited} />
          <InfoRow label="중도해지 이자" value={SAVINGS.earlyInterest} />
          <InfoRow label="줄어드는 이자" value={`${SAVINGS.lostInterest} 덜 받아요`} />
        </InfoList>
        <div className="px-screen-margin pt-32">
          <Select
            label="받을 계좌"
            sheetTitle="받을 계좌 고르기"
            options={ACCOUNTS}
            value={account}
            onValueChange={(next) => {
              setAccount(next);
              setError(undefined);
            }}
            disabled={loading}
            invalid={Boolean(error)}
            errorMessage={error}
          />
          {loading && <LoadingStep />}
        </div>
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button loading={loading} onClick={() => setConfirmOpen(true)}>
          해지하기
        </Button>
      </BottomFixed>
      <Modal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="적금을 해지할까요?"
        description={`만기까지 두면 받을 이자보다 ${SAVINGS.lostInterest}을 덜 받아요. 해지하면 되돌릴 수 없어요.`}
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

// 기다림: 지금 하는 일을 차례로 한 줄로 알린다(docs/WRITING.md "기다림"). 처리 중 표시는 버튼 안 Spinner 하나다
function LoadingStep() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p role="status" className="pt-8 text-body-md text-neutral-muted">
      {STEPS[step]}
    </p>
  );
}
