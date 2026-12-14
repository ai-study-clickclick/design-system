"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/components/ui/cn";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { ListItem } from "@/components/ui/list-item";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { TextButton } from "@/components/ui/text-button";
import { TooltipBubble } from "@/components/ui/tooltip";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { BankLogo } from "./bank-logo";

// v0.3: v0.2 피드백 반영(이자 말풍선 · "계좌 바꾸기"를 영역 제목 오른쪽 · 시트 글자 · 추가 버튼 작게 · 은행 색 아이콘)
// 공용 변경(헤더 고정 · 하단 버튼 위 흐림 · 글자 버튼 연하게 · 시트 간격 · 최대 폭 540)은 모든 버전에 함께 보인다
// v0.2까지: 영역 나누기 · 2줄 문장형 큰 제목 "~할게요"(확인 요청이 "~할까요?"로 묻기 때문) · 계산 순서 · 강조 영역 · 받을 계좌 카드 + 바꾸기 시트 · "다음에 할게요")
// 브리프: briefs/261204-savings-cancel.md · 화면 성격: 입력
// 상태 장면: 정상 · 기다림(받을 계좌 확인 중 → 적금 확인 중) · 실패(받을 계좌 문제)
export const STATES = ["정상", "기다림", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
const SAVINGS = {
  name: "딸깍 월급 모으기 적금",
  deposited: "2,400,000원",
  earlyInterest: "6,000원",
  payout: "2,406,000원",
  lostInterest: "42,000원",
  maturityInterest: "48,000원",
  maturityDate: "2027년 6월 25일",
};

type Account = { id: string; bank: string; number: string; name: string };

const ACCOUNTS: Account[] = [
  { id: "linked", bank: "딸깍은행", number: "1002-381-554821", name: "입출금통장" },
  { id: "sub", bank: "딸깍은행", number: "1002-920-771093", name: "생활비통장" },
  { id: "other", bank: "모아은행", number: "352-0187-6630-13", name: "월급통장" },
];

const STEPS = ["받을 계좌를 확인하고 있어요", "적금 정보를 확인하고 있어요"];

export function render(state: string) {
  return (
    <>
      <TopBar title="적금 해지" left={<TopBarBackButton />} />
      {state === "정상" && <CancelForm />}
      {state === "기다림" && <CancelForm loading />}
      {state === "실패" && <CancelForm accountError="거래가 멈춘 계좌라 다른 계좌를 골라 주세요" />}
    </>
  );
}

// 큰 제목 → 금액 영역(넣은 돈 · 이자 → 구분선 → 받는 돈) → 줄어드는 이자 말풍선 → 굵은 구분선 → 받을 계좌(제목 오른쪽 "계좌 바꾸기") + 카드
// → 하단 고정 "해지하기" + "다음에 할게요"
function CancelForm({ loading = false, accountError }: { loading?: boolean; accountError?: string }) {
  const [accountId, setAccountId] = useState(accountError ? "sub" : "linked");
  const [error, setError] = useState(accountError);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const account = ACCOUNTS.find((a) => a.id === accountId) ?? ACCOUNTS[0];

  return (
    <>
      <main className="flex flex-1 flex-col">
        <BodyTitle variant="page" title={`${SAVINGS.name}을\n해지할게요`} />

        {/* 보여 주는 영역: 계산에 들어가는 값 → 구분선 → 계산 결과 */}
        <section aria-label="해지 금액" className="flex flex-col gap-16 px-screen-margin">
          <InfoList>
            <InfoRow label="지금까지 넣은 돈" value={SAVINGS.deposited} />
            <InfoRow label="중도해지 이자" value={`+${SAVINGS.earlyInterest}`} />
          </InfoList>
          <Divider />
          <InfoList>
            <InfoRow label="해지하면 받는 돈" value={SAVINGS.payout} emphasis />
          </InfoList>
          {/* 계산에 들어가지 않는 손해는 말풍선으로 따로 강조. 꼬리는 위 받는 돈 금액 쪽 */}
          <TooltipBubble
            title={`이자를 ${SAVINGS.lostInterest} 덜 받아요`}
            description={`${SAVINGS.maturityDate} 만기까지 두면 이자 ${SAVINGS.maturityInterest}을 받을 수 있어요`}
          />
        </section>

        <Divider variant="thick" className="mt-32" />

        {/* 고르는 영역: 받을 계좌(바꿀 수 있는 값은 카드로 보여 주고 "바꾸기"로 고친다) */}
        <section aria-labelledby="payout-account" className="flex flex-col pt-32">
          <BodyTitle
            variant="section"
            title="받을 계좌"
            id="payout-account"
            action={
              !loading && (
                <TextButton size="sm" onClick={() => setSheetOpen(true)}>
                  계좌 바꾸기
                </TextButton>
              )
            }
          />
          <div className="flex flex-col gap-8 px-screen-margin">
            <AccountCard account={account} invalid={Boolean(error)} />
            {error && (
              <p role="alert" className="text-body-sm text-critical">
                {error}
              </p>
            )}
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

      <BottomSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="어느 계좌로 받을까요?"
        footer={
          <Button variant="secondary" size="md">
            <Plus aria-hidden className="size-16" />
            다른 계좌 추가하기
          </Button>
        }
      >
        <ul className="-mx-(--bottom-sheet-padding)">
          {ACCOUNTS.map((a) => (
            <li key={a.id}>
              <ListItem
                className="px-(--bottom-sheet-padding)"
                size="md"
                prefix={<BankLogo bank={a.bank} />}
                title={`${a.bank} ${a.number}`}
                description={a.name}
                selected={a.id === accountId}
                onClick={() => {
                  setAccountId(a.id);
                  setError(undefined);
                  setSheetOpen(false);
                }}
              />
            </li>
          ))}
        </ul>
      </BottomSheet>

      <Modal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="적금을 해지할까요?"
        description={`이자를 ${SAVINGS.lostInterest} 덜 받고, 해지하면 되돌릴 수 없어요.`}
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

// 받을 계좌: 은행 로고(로고 대신 은행 첫 글자) + 은행 · 계좌번호 + 계좌 이름(가장 덜 중요해서 작게)
function AccountCard({ account, invalid }: { account: Account; invalid: boolean }) {
  return (
    <Card className={cn("flex-row items-center gap-12", invalid && "border-2 border-critical-solid")}>
      <BankLogo bank={account.bank} />
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-label-base text-neutral">
          {account.bank} {account.number}
        </span>
        <span className="text-body-sm text-neutral-subtle">{account.name}</span>
      </div>
    </Card>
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
    <p role="status" className="text-body-sm text-neutral-muted">
      {STEPS[step]}
    </p>
  );
}
