"use client";

// 브리프: briefs/261230-remit-account.md
// 화면 성격: 입력
// 상황: 계좌, 돈, 여러 단계
// 상태 장면: 정상 · 기다림 · 실패 · 신고된 계좌

import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패", "신고된 계좌"] as const;
type State = (typeof STATES)[number];

// 예시 값은 모두 지어낸 값이다. groups는 계좌번호를 끊어 보여 주는 자릿수
const BANKS = [
  { name: "딸깍은행", groups: [4, 3, 6] },
  { name: "모아은행", groups: [3, 4, 4, 2] },
  { name: "새봄은행", groups: [3, 3, 6] },
  { name: "나래은행", groups: [3, 6, 5] },
  { name: "온들은행", groups: [4, 2, 7] },
  { name: "다온은행", groups: [3, 2, 7] },
  { name: "가람은행", groups: [3, 3, 6] },
  { name: "도담은행", groups: [4, 4, 4] },
  { name: "라온은행", groups: [3, 4, 5] },
];

const BANK_OPTIONS = BANKS.map(({ name }) => ({
  value: name,
  label: name,
  icon: <Avatar size="sm" name={name} aria-hidden />,
  smallIcon: <Avatar size="sm" name={name} aria-hidden className="size-24" />,
}));

const COPIED = "3520187663013";
const MIN_DIGITS = 11;
// 받는 분 확인이 끝나기까지의 예시 시간. 1초가 안 돼 정상 장면에서는 기다림 표시가 보이지 않는다
const LOOKUP_MS = 800;
const TIMEOUT_MS = 10000;

function recommendBank(digits: string) {
  if (digits.startsWith("352")) return "모아은행";
  let sum = 0;
  for (const d of digits.slice(0, 3)) sum += Number(d);
  return BANKS[sum % BANKS.length].name;
}

function formatAccount(digits: string, bank?: string) {
  const groups = BANKS.find((b) => b.name === bank)?.groups;
  if (!groups) return digits;
  const parts: string[] = [];
  let start = 0;
  groups.forEach((length, i) => {
    const end = i === groups.length - 1 ? undefined : start + length;
    const part = digits.slice(start, end);
    if (part) parts.push(part);
    start += length;
  });
  return parts.join("-");
}

export default function RemitAccountScreen() {
  return <ScreenFrame states={STATES}>{(state) => <AccountForm key={state} state={state as State} />}</ScreenFrame>;
}

function AccountForm({ state }: { state: State }) {
  const filled = state !== "정상";
  const [digits, setDigits] = useState(filled ? COPIED : "");
  const [pickedBank, setPickedBank] = useState<string>();
  const [recipient, setRecipient] = useState(state === "신고된 계좌" ? "김하늘" : undefined);
  const [failed, setFailed] = useState(state === "실패");
  // 신고 여부는 장면에서 처음 넣은 계좌에만 해당한다. 계좌를 고치면 배너를 숨긴다
  const [reported, setReported] = useState(state === "신고된 계좌");
  // 기다림 장면: 10초가 지나면 불러오기 실패로 바꾸고 다시 시도를 준다
  const [held, setHeld] = useState(state === "기다림");
  const [timedOut, setTimedOut] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  const complete = digits.length >= MIN_DIGITS;
  const bank = complete ? (pickedBank ?? recommendBank(digits)) : undefined;

  useEffect(() => {
    if (!bank || recipient || failed || held) return;
    const timer = setTimeout(() => setRecipient("김하늘"), LOOKUP_MS);
    return () => clearTimeout(timer);
  }, [digits, bank, recipient, failed, held]);

  useEffect(() => {
    if (!held || timedOut) return;
    const timer = setTimeout(() => setTimedOut(true), TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [held, timedOut]);

  const resetCheck = () => {
    setTimedOut(false);
    setRecipient(undefined);
    setFailed(false);
    setReported(false);
    setHeld(false);
  };
  const changeDigits = (value: string) => {
    const next = value.replace(/\D/g, "");
    setDigits(next);
    if (next.length < MIN_DIGITS) setPickedBank(undefined);
    resetCheck();
  };
  const changeBank = (value: string) => {
    setPickedBank(value);
    resetCheck();
  };

  return (
    <>
      <TopBar title="송금" right={<TopBarCloseButton onClick={() => digits && setLeaveOpen(true)} />} />
      <main className="flex flex-1 flex-col">
        <BodyTitle title={"받는 계좌를\n입력할게요"} />
        <div className="flex flex-col gap-24 px-screen-margin">
          <Input
            label="계좌번호"
            placeholder="123-456-789012"
            inputMode="numeric"
            autoComplete="off"
            value={formatAccount(digits, bank)}
            onChange={(e) => changeDigits(e.target.value)}
            onClear={() => changeDigits("")}
            invalid={failed}
            errorMessage="찾을 수 없는 계좌라 번호와 은행을 확인해 주세요"
          />
          {bank && (
            <Select
              label="은행"
              sheetTitle="은행"
              sheetLayout="grid"
              options={BANK_OPTIONS}
              value={bank}
              onValueChange={changeBank}
            />
          )}
        </div>
        {!digits && (
          <ListItem
            className="mt-8"
            title={formatAccount(COPIED, recommendBank(COPIED))}
            description="복사한 계좌번호"
            suffix={
              <Button variant="secondary" size="sm" onClick={() => changeDigits(COPIED)}>
                붙여넣기
              </Button>
            }
          />
        )}
        <div aria-live="polite" className="pt-24">
          {bank && !failed && timedOut && (
            <ListItem
              title="받는 분을 확인하지 못했어요"
              description="조금 뒤에 다시 시도해 주세요"
              suffix={
                <Button variant="outline" size="md" onClick={resetCheck}>
                  다시 시도
                </Button>
              }
            />
          )}
          {bank && !failed && !timedOut && (recipient || held) && (
            <ListItem
              variant="info"
              title="받는 분"
              highlight={!!recipient}
              suffix={
                recipient ?? (
                  <span className="flex items-center gap-8 text-label-md text-neutral-subtle">
                    <Spinner size="sm" label="받는 분을 확인하는 중" />
                    이름을 확인하고 있어요
                  </span>
                )
              }
            />
          )}
        </div>
        {reported && (
          <div className="mt-auto pt-16">
            <Banner
              variant="inset"
              tone="critical"
              title="사기 신고가 있는 계좌예요"
              description="최근 3개월 동안 3번 신고됐어요. 판매자를 다시 확인해 주세요."
            />
          </div>
        )}
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button disabled={!recipient}>다음</Button>
      </BottomFixed>
      <Modal open={leaveOpen} onOpenChange={setLeaveOpen} title="송금을 그만둘까요?" description="입력한 계좌번호가 사라져요">
        <ModalFooter>
          <ModalCancel asChild>
            <Button variant="secondary" size="md">
              계속하기
            </Button>
          </ModalCancel>
          <ModalAction asChild>
            <Button size="md" onClick={() => changeDigits("")}>
              그만두기
            </Button>
          </ModalAction>
        </ModalFooter>
      </Modal>
    </>
  );
}
