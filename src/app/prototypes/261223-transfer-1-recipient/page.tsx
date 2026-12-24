"use client";

// 브리프: briefs/261223-transfer-1-recipient.md · 화면 성격: 입력(여러 단계 흐름의 첫 단계)
// 상태 장면: 정상 · 기다림(다음을 누른 뒤 받는 계좌 확인 중) · 실패(받는 계좌를 찾지 못함, 계좌번호 칸 아래에 보여 줌)

import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
const BANKS = ["딸깍은행", "모아은행", "푸른은행", "새봄은행", "나루은행", "다온은행", "바른은행", "도담은행"];

type Recipient = { name: string; bank: string; number: string; masked: string };

const RECENTS: Recipient[] = [
  { name: "박하늘", bank: "모아은행", number: "352-0187-6630-13", masked: "352-****-6630-13" },
  { name: "이도윤", bank: "딸깍은행", number: "1002-381-554821", masked: "1002-***-554821" },
  { name: "정새봄", bank: "푸른은행", number: "110-482-903317", masked: "110-***-903317" },
  { name: "최가온", bank: "나루은행", number: "3333-07-2214508", masked: "3333-**-2214508" },
];

const MIN_DIGITS = 10;
const MAX_DIGITS = 14;

const FILLED = { bank: "모아은행", number: "352-0187-6630-19" };

export default function TransferRecipientScreen() {
  return (
    <ScreenFrame
      versions={[
        {
          name: "v0.1",
          states: STATES,
          author: "Claude · 요청 1nah",
          createdAt: "26.12.23 08:44",
          render: (state) => (
            <RecipientForm
              key={state}
              initial={state === "정상" ? undefined : FILLED}
              loading={state === "기다림"}
              submitError={state === "실패" ? "은행과 계좌번호가 맞는지 확인해 주세요" : undefined}
            />
          ),
        },
      ]}
    />
  );
}

function RecipientForm({
  initial = { bank: "", number: "" },
  loading = false,
  submitError,
}: {
  initial?: { bank: string; number: string };
  loading?: boolean;
  submitError?: string;
}) {
  const [bank, setBank] = useState(initial.bank);
  const [number, setNumber] = useState(initial.number);
  const [recentName, setRecentName] = useState<string>();
  const [error, setError] = useState(submitError);
  const [leaveOpen, setLeaveOpen] = useState(false);

  const digits = number.replace(/\D/g, "").length;
  const validNumber = digits >= MIN_DIGITS && digits <= MAX_DIGITS;
  const ready = bank !== "" && validNumber && !error;
  const dirty = bank !== "" || number !== "";

  const lengthError = `계좌번호 ${MIN_DIGITS}~${MAX_DIGITS}자리를 입력해 주세요`;

  const changeNumber = (next: string) => {
    setNumber(next);
    setRecentName(undefined);
    // 한 번 오류가 난 칸은 고치는 즉시 다시 검사한다(docs/UX.md "검사")
    if (error) {
      const count = next.replace(/\D/g, "").length;
      setError(count >= MIN_DIGITS && count <= MAX_DIGITS ? undefined : lengthError);
    }
  };

  const fillRecent = (recipient: Recipient) => {
    setBank(recipient.bank);
    setNumber(recipient.number);
    setRecentName(recipient.name);
    setError(undefined);
  };

  const help = recentName ? `${recentName}님 계좌예요` : ready ? undefined : "은행과 계좌번호를 모두 입력해 주세요";

  return (
    <>
      <TopBar title="송금" left={<TopBarCloseButton onClick={() => dirty && !loading && setLeaveOpen(true)} />} />

      {/* 확인하는 동안에는 모양을 그대로 두고 눌러도 반응하지 않게 한다(docs/UX.md "요소의 상태") */}
      <main inert={loading} className="flex flex-1 flex-col">
        <p aria-label="2단계 중 1단계" className="px-screen-margin pt-40 text-emphasis-md text-neutral-subtle">
          1/2
        </p>
        <BodyTitle variant="page" title={"받는 분을\n정할게요"} className="pt-8" />

        {/* 입력 영역 */}
        <section aria-label="받는 계좌" className="flex flex-col gap-24 px-screen-margin">
          <Select
            label="은행"
            placeholder="딸깍은행"
            sheetTitle="은행"
            options={BANKS.map((name) => ({ value: name, label: name, icon: <NameAvatar name={name} /> }))}
            value={bank}
            onValueChange={(next) => {
              setBank(next);
              setRecentName(undefined);
              if (validNumber) setError(undefined);
            }}
          />
          <Input
            label="계좌번호"
            placeholder="123-456-789012"
            inputMode="numeric"
            autoComplete="off"
            value={number}
            onChange={(event) => changeNumber(event.target.value)}
            onClear={() => {
              setNumber("");
              setRecentName(undefined);
              setError(undefined);
            }}
            onBlur={() => {
              if (number.trim() !== "" && !validNumber) setError(lengthError);
            }}
            description={help}
            invalid={Boolean(error)}
            errorMessage={error}
          />
        </section>

        <Divider variant="thick" className="mt-32" />

        {/* 고르는 영역: 누르면 위 입력칸이 채워진다 */}
        <section aria-labelledby="recent-title" className="flex flex-col pt-32">
          <BodyTitle variant="section" title="최근 보낸 분" id="recent-title" className="pb-0" />
          <ul>
            {RECENTS.map((recipient) => (
              <li key={recipient.number}>
                <ListItem
                  size="md"
                  prefix={<NameAvatar name={recipient.name} />}
                  title={recipient.name}
                  description={`${recipient.bank} ${recipient.masked}`}
                  onClick={() => fillRecent(recipient)}
                />
              </li>
            ))}
          </ul>
        </section>
        <BottomFixedSpacer />
      </main>

      {/* 다음 단계(금액 입력)는 범위 밖이라 정상 장면에서 눌러도 넘어가지 않는다 */}
      <BottomFixed>
        <Button disabled={!ready} loading={loading}>
          다음
        </Button>
      </BottomFixed>

      <Modal open={leaveOpen} onOpenChange={setLeaveOpen} title="송금을 그만둘까요?" description="입력한 은행과 계좌번호가 지워져요">
        <ModalFooter>
          <ModalCancel asChild>
            <Button variant="secondary" size="md">
              계속하기
            </Button>
          </ModalCancel>
          <ModalAction asChild>
            <Button variant="critical" size="md">
              그만두기
            </Button>
          </ModalAction>
        </ModalFooter>
      </Modal>
    </>
  );
}

// 사진 · 로고 자리: DESIGN.md Avatar 규칙대로 이름 첫 글자 + 이름으로 정한 색 5종
const AVATAR_TONES = [
  "bg-brand-tint text-brand-contrast",
  "bg-informative-tint text-informative-contrast",
  "bg-positive-tint text-positive-contrast",
  "bg-warning-tint text-warning-contrast",
  "bg-critical-tint text-critical-contrast",
];

function NameAvatar({ name }: { name: string }) {
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  return (
    <Avatar
      size="sm"
      aria-hidden
      fallback={<span className={cn("flex size-full items-center justify-center text-label-md", AVATAR_TONES[sum % AVATAR_TONES.length])}>{name.slice(0, 1)}</span>}
    />
  );
}
