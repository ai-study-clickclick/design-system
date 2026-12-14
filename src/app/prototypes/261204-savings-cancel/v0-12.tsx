"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { Select } from "@/components/ui/select";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { TextButton } from "@/components/ui/text-button";
import { TooltipBubble } from "@/components/ui/tooltip";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { BankLogo } from "./bank-logo";

// v0.12: 말풍선 모서리 radius.sm · "이자를" 뺌 · 계좌 카드 모서리 radius.lg · 시트 목록 사이 4
// v0.11: 계좌 카드 테두리 새 중간 회색(stroke.neutral-soft #e6e7eb) · 말풍선 글자 600 · 안 여백 12/8 · 면 다시 bg.brand-weak · 금액과 12 띄움
// v0.10: 말풍선 면을 한 단계 진하게 bg.brand-weak(#fff2ec) → bg.brand-tint(#ffe8db)
// v0.9: 받을 계좌 카드 테두리를 stroke.neutral-muted(약 #f0f0f0)로(Select card 공용 값)
// v0.8: 말풍선을 그림자 없는 연한 주황 면(brandWeak)으로, 문구 1줄
// v0.7: 말풍선을 글자만큼(hug) · 주황 한 문장 · 말풍선 그림자 shadow.bubble · 하단 버튼 위 흐림을 버튼 위 끝에 붙임
// v0.6: 적금 시작일 · 만기 예정일 추가 · 말풍선 3/4 폭 · 오른쪽 정렬 · 금액에 더 붙임 · 그림자 진하게 · 날짜 뺀 말풍선 문구
// v0.5: 큰 제목 위 40 · 계좌 카드 테두리 한 단계 연하게 · 카드 주인 줄 한 단계 작게 · 말풍선을 흰 면 + 그림자, 화면 2/3 폭 오른쪽 붙임, 모서리 한 단계 둥글게
// v0.4: "계좌 바꾸기" 버튼을 빼고 받을 계좌 카드 자체를 드롭다운(Select variant="card", 오른쪽 화살표)으로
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
  startDate: "2024년 6월 25일",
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
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <main className="flex flex-1 flex-col">
        <BodyTitle variant="page" title={`${SAVINGS.name}을\n해지할게요`} />

        {/* 보여 주는 영역: 계산에 들어가는 값 → 구분선 → 계산 결과 */}
        <section aria-label="해지 금액" className="flex flex-col gap-16 px-screen-margin">
          <InfoList>
            <InfoRow label="적금 시작일" value={SAVINGS.startDate} />
            <InfoRow label="만기 예정일" value={SAVINGS.maturityDate} />
            <InfoRow label="지금까지 넣은 돈" value={SAVINGS.deposited} />
            <InfoRow label="중도해지 이자" value={`+${SAVINGS.earlyInterest}`} />
          </InfoList>
          <Divider />
          <InfoList>
            <InfoRow label="해지하면 받는 돈" value={SAVINGS.payout} emphasis />
          </InfoList>
          {/* 계산에 들어가지 않는 손해는 말풍선으로 따로 강조. 꼬리는 위 받는 돈 금액 쪽 */}
          <TooltipBubble
            tone="brandWeak"
            className="-mt-4 self-end rounded-sm text-right"
            title={`만기까지 두면 ${SAVINGS.lostInterest} 더 받을 수 있어요`}
          />
        </section>

        <Divider variant="thick" className="mt-32" />

        {/* 고르는 영역: 받을 계좌. 기본값이 있고 바꿀 수 있는 값이라 카드형 드롭다운으로 다 보여 준다 */}
        <section aria-labelledby="payout-account" className="flex flex-col pt-32">
          <BodyTitle variant="section" title="받을 계좌" id="payout-account" />
          <div className="flex flex-col gap-8 px-screen-margin">
            <Select
              id="payout-account-select"
              variant="card"
              sheetTitle="어느 계좌로 받을까요?"
              options={ACCOUNTS.map((a) => ({
                value: a.id,
                icon: <BankLogo bank={a.bank} />,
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
              sheetFooter={
                <Button variant="secondary" size="md">
                  <Plus aria-hidden className="size-16" />
                  다른 계좌 추가하기
                </Button>
              }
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
