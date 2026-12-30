"use client";

// v0.3: 출금 계좌 잔액을 빼고, 받는 분 통장 표기 · 내 통장 표기 입력칸을 더함
// 브리프: briefs/261218-transfer-confirm.md · 화면 성격: 확인
// 상태 장면: 정상 · 기다림(보내기 버튼 안 처리 중 표시 + 출금 계좌 아래 "돈을 보내고 있어요")
// 송금 실패는 결과 화면(이번에 만들지 않음)의 실패 장면이라 이 화면에는 만들지 않는다

import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { Divider } from "@/components/ui/divider";
import { InfoList, InfoRow } from "@/components/ui/info-row";
import { Input } from "@/components/ui/input";
import { NumberKeypad } from "@/components/ui/number-keypad";
import { Select } from "@/components/ui/select";
import { TooltipBubble } from "@/components/ui/tooltip";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { PinDots } from "./pin-dots";

export const STATES = ["정상", "기다림"] as const;

// 예시 값은 모두 지어낸 값이다
const TRANSFER = {
  name: "김하늘",
  bank: "모아은행",
  number: "352-0187-6630-13",
  amount: "3,000,000원",
  fee: "500원",
  total: "3,000,500원",
  // 내 이름(보내는 사람). 받는 분 통장 표기의 기본값
  myName: "이도윤",
};

type Account = { id: string; bank: string; number: string; name: string };

const ACCOUNTS: Account[] = [
  { id: "living", bank: "딸깍은행", number: "1002-920-771093", name: "생활비 통장" },
  { id: "salary", bank: "딸깍은행", number: "1002-381-554821", name: "월급 통장" },
  { id: "saving", bank: "모아은행", number: "352-0921-4410-07", name: "비상금 통장" },
];

const PIN_LENGTH = 6;
// 진행 정도를 알 수 없는 요청은 10초가 넘으면 기다림을 끝낸다(docs/UX.md "로딩")
// 실패는 결과 화면(이번에 만들지 않음)이 보여 주므로 이 화면은 처음 상태로만 돌아간다
const SEND_TIMEOUT_MS = 10000;

export function render(state: string) {
  return (
    <>
      <TopBar title="송금" left={<TopBarBackButton />} />
      {state === "정상" && <ConfirmBody timeout />}
      {state === "기다림" && <ConfirmBody sending />}
    </>
  );
}

function ConfirmBody({ sending: initialSending = false, timeout = false }: { sending?: boolean; timeout?: boolean }) {
  const [accountId, setAccountId] = useState("living");
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [sending, setSending] = useState(initialSending);
  const [theirMemo, setTheirMemo] = useState(TRANSFER.myName);
  const [myMemo, setMyMemo] = useState(TRANSFER.name);

  useEffect(() => {
    if (!sending || !timeout) return;
    const timer = setTimeout(() => setSending(false), SEND_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [sending, timeout]);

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

        {/* 받는 계좌: 받는 분 이름은 큰 제목에 있어 따로 두지 않는다. 처음 보내는 계좌라 줄 아래에 늘 보이는 말풍선. 꼬리는 계좌번호 쪽(오른쪽) */}
        <section aria-label="받는 계좌" className="flex flex-col gap-12 px-screen-margin">
          <InfoList>
            <InfoRow label="받는 계좌" value={`${TRANSFER.bank} ${TRANSFER.number}`} />
          </InfoList>
          <TooltipBubble className="self-end" title="처음 보내는 계좌예요" />
        </section>

        {/* 금액: 계산에 들어가는 값 → 구분선 → 빠지는 돈 */}
        <section aria-labelledby="amount" className="flex flex-col pt-32">
          <BodyTitle variant="section" id="amount" title="금액" />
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

        {/* 입력 영역: 출금 계좌(카드형 선택, 내 계좌라 계좌번호를 다 보인다. 잔액은 금액 입력 화면에서 보인다) → 통장 표기 2개. 입력칸 사이 24 */}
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
                description: a.name,
              }))}
              value={accountId}
              onValueChange={setAccountId}
              disabled={sending}
            />
          </div>
          <div className="flex flex-col gap-24 px-screen-margin pt-24">
            <Input label="받는 분 통장 표기" value={theirMemo} onChange={(e) => setTheirMemo(e.target.value)} disabled={sending} />
            <Input label="내 통장 표기" value={myMemo} onChange={(e) => setMyMemo(e.target.value)} disabled={sending} />
            {sending && <SendingStep />}
          </div>
        </section>
        <BottomFixedSpacer />
      </main>

      {/* 닫기 성격 보조 버튼 + 채움 버튼이라 3:7 */}
      <BottomFixed ratio="3:7">
        <Button variant="secondary" disabled={sending}>
          취소
        </Button>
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
