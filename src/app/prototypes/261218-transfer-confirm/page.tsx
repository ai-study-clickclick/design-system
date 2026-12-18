"use client";

// 브리프: briefs/261218-transfer-confirm.md · 화면 성격: 확인
// 상태 장면: 정상 · 기다림(보내기 버튼 안 처리 중 표시 + 출금 계좌 아래 "돈을 보내고 있어요")
// 송금 실패는 결과 화면(이번에 만들지 않음)의 실패 장면이라 이 화면에는 만들지 않는다

import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { NumberKeypad } from "@/components/ui/number-keypad";
import { Select } from "@/components/ui/select";
import { TextButton } from "@/components/ui/text-button";
import { TooltipBubble } from "@/components/ui/tooltip";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";
import { PinDots } from "./pin-dots";

const STATES = ["정상", "기다림"] as const;

// 예시 값은 모두 지어낸 값이다
const TRANSFER = {
  name: "김하늘",
  bank: "모아은행",
  number: "352-0187-6630-13",
  amount: "3,000,000원",
  fee: "500원",
  total: "3,000,500원",
};

type Account = { id: string; bank: string; number: string; name: string; balance: string };

const ACCOUNTS: Account[] = [
  { id: "living", bank: "딸깍은행", number: "1002-920-771093", name: "생활비 통장", balance: "4,820,000원" },
  { id: "salary", bank: "딸깍은행", number: "1002-381-554821", name: "월급 통장", balance: "6,215,300원" },
  { id: "saving", bank: "모아은행", number: "352-0921-4410-07", name: "비상금 통장", balance: "1,150,000원" },
];

const PIN_LENGTH = 6;

export default function TransferConfirmScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="송금" left={<TopBarBackButton />} />
          {state === "정상" && <ConfirmBody />}
          {state === "기다림" && <ConfirmBody sending />}
        </>
      )}
    </ScreenFrame>
  );
}

function ConfirmBody({ sending: initialSending = false }: { sending?: boolean }) {
  const [accountId, setAccountId] = useState("living");
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [sending, setSending] = useState(initialSending);

  const press = (digit: string) => {
    const next = (pin + digit).slice(0, PIN_LENGTH);
    setPin(next);
    // 6자리를 다 누르면 시트를 닫고 보내기를 시작한다(프로토타입에서는 어떤 6자리든 맞은 것으로 본다)
    if (next.length === PIN_LENGTH) {
      setTimeout(() => {
        setPinOpen(false);
        setPin("");
        setSending(true);
      }, 200);
    }
  };

  return (
    <>
      <main className="flex flex-1 flex-col">
        <BodyTitle variant="page" title={`${TRANSFER.name}님에게\n${TRANSFER.amount}을 보낼게요`} />

        {/* 받는 분: 처음 보내는 계좌라 이름 아래에 늘 보이는 말풍선으로 강조. 꼬리는 이름 쪽(오른쪽) */}
        <section aria-labelledby="receiver" className="flex flex-col">
          <BodyTitle
            variant="section"
            id="receiver"
            title="받는 분"
            action={
              <TextButton size="sm" disabled={sending}>
                바꾸기
              </TextButton>
            }
          />
          <div className="flex flex-col gap-12 px-screen-margin">
            <InfoList>
              <InfoRow label="받는 분 이름" value={TRANSFER.name} emphasis />
            </InfoList>
            <TooltipBubble className="self-end" title="처음 보내는 계좌라 받는 분 이름을 꼭 확인해 주세요" />
            <InfoList>
              <InfoRow label="받는 계좌" value={`${TRANSFER.bank} ${TRANSFER.number}`} />
            </InfoList>
          </div>
        </section>

        {/* 금액: 계산에 들어가는 값 → 구분선 → 빠지는 돈 */}
        <section aria-labelledby="amount" className="flex flex-col pt-32">
          <BodyTitle
            variant="section"
            id="amount"
            title="금액"
            action={
              <TextButton size="sm" disabled={sending}>
                바꾸기
              </TextButton>
            }
          />
          <div className="flex flex-col gap-16 px-screen-margin">
            <InfoList>
              <InfoRow label="보내는 금액" value={TRANSFER.amount} />
              <InfoRow label="수수료" value={TRANSFER.fee} />
            </InfoList>
            <Divider />
            <InfoList>
              <InfoRow label="빠지는 돈" value={TRANSFER.total} emphasis />
            </InfoList>
          </div>
        </section>

        <Divider variant="thick" className="mt-32" />

        {/* 출금 계좌: 기본값이 있고 바꿀 수 있는 값이라 카드형 선택. 내 계좌라 계좌번호를 다 보인다 */}
        <section aria-labelledby="from-account" className="flex flex-col pt-32">
          <BodyTitle variant="section" title="출금 계좌" id="from-account" />
          <div className="flex flex-col gap-8 px-screen-margin">
            <Select
              id="from-account-select"
              variant="card"
              sheetTitle="출금 계좌를 골라 주세요"
              options={ACCOUNTS.map((a) => ({
                value: a.id,
                icon: <BankAvatar bank={a.bank} />,
                label: `${a.bank} ${a.number}`,
                description: `${a.name} · 잔액 ${a.balance}`,
              }))}
              value={accountId}
              onValueChange={setAccountId}
              disabled={sending}
            />
            {sending && <SendingStep />}
          </div>
        </section>
        <BottomFixedSpacer />
      </main>

      <BottomFixed>
        <Button loading={sending} onClick={() => setPinOpen(true)}>
          보내기
        </Button>
      </BottomFixed>

      <BottomSheet
        open={pinOpen}
        onOpenChange={(open) => {
          setPinOpen(open);
          if (!open) setPin("");
        }}
        title="간편비밀번호를 눌러 주세요"
      >
        <div className="flex flex-col gap-24 pt-16">
          <PinDots length={PIN_LENGTH} filled={pin.length} />
          <NumberKeypad
            className="-mx-(--bottom-sheet-padding)"
            // NumberKeypad의 onKeyPress 타입이 div 기본 onKeyPress(키보드 이벤트)와 겹쳐서 둘 다 받는 함수로 넘긴다(부품은 고치지 않음)
            onKeyPress={(key: unknown) => typeof key === "string" && press(key)}
            onDelete={() => setPin((p) => p.slice(0, -1))}
            extraKey={{ label: "전체 삭제", onPress: () => setPin("") }}
          />
        </div>
      </BottomSheet>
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

// 기다림: 처리 중 표시는 버튼 안 Spinner 하나. 4초가 넘으면 지금 하는 일을 출금 계좌 아래 한 줄로 알린다
// 프로토타입 기다림 장면에서는 바로 보인다
function SendingStep() {
  return (
    <p role="status" className="text-caption font-medium text-neutral-subtle">
      돈을 보내고 있어요
    </p>
  );
}
