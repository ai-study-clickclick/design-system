"use client";

// 브리프: briefs/261223-remit-1-account.md · 화면 성격: 입력(여러 단계 흐름의 1단계)
// 상태 장면: 정상(복사한 계좌번호에서 시작) · 신고 계좌(정상에서 신고가 있는 계좌일 때) · 기다림(받는 분 확인 중) · 실패(계좌를 찾지 못함)
// 예외: 사기 신고 배너는 화면 맨 위가 아니라 하단 고정 버튼 바로 위에 둔다(브리프 메모)

import { useEffect, useState } from "react";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "신고 계좌", "기다림", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
const COPIED = "352-0187-663013";
const REPORTED = "110-4825-907316";
const RECIPIENT = "김하늘";
const BANKS = ["모아은행", "딸깍은행", "새봄은행", "바다은행", "한결은행", "도토리은행", "푸른저축은행"];
const RECOMMENDED_BANK = BANKS[0];

const MIN_DIGITS = 10;
const MAX_DIGITS = 14;
// 다 넣었는지 잠깐 기다렸다가 은행을 추천하고 받는 분을 찾는다. 1초 안에 끝나 로딩 표시는 하지 않는다
const LOOKUP_DELAY = 700;

const digitsOf = (value: string) => value.replace(/\D/g, "").slice(0, MAX_DIGITS);

/** 어떻게 넣든 하이픈을 자동으로 맞춘다 */
function formatAccount(value: string) {
  const d = digitsOf(value);
  return [d.slice(0, 3), d.slice(3, 7), d.slice(7)].filter(Boolean).join("-");
}

type Status = "idle" | "checking" | "found" | "notFound";

export default function RemitAccountScreen() {
  return (
    <ScreenFrame
      versions={[
        {
          name: "v0.1",
          states: STATES,
          author: "Claude · 요청 1nah",
          createdAt: "26.12.23 23:19",
          render: (state) => (
            <>
              <TopBar title="송금" left={<TopBarCloseButton />} />
              {state === "정상" && <AccountForm key={state} />}
              {state === "신고 계좌" && <AccountForm key={state} initialAccount={REPORTED} initialStatus="found" />}
              {state === "기다림" && <AccountForm key={state} initialAccount={COPIED} initialStatus="checking" />}
              {state === "실패" && <AccountForm key={state} initialAccount="352-0187-663" initialStatus="notFound" />}
            </>
          ),
        },
      ]}
    />
  );
}

function AccountForm({ initialAccount = "", initialStatus = "idle" }: { initialAccount?: string; initialStatus?: Status }) {
  const [account, setAccount] = useState(initialAccount);
  const [bank, setBank] = useState<string | undefined>(initialAccount ? RECOMMENDED_BANK : undefined);
  const [status, setStatus] = useState<Status>(initialStatus);
  // 고치기 전에는 장면에 정해 둔 모습을 그대로 둔다
  const [edited, setEdited] = useState(false);

  useEffect(() => {
    if (!edited || digitsOf(account).length < MIN_DIGITS) return;
    const timer = setTimeout(() => {
      setBank((prev) => prev ?? RECOMMENDED_BANK);
      setStatus("found");
    }, LOOKUP_DELAY);
    return () => clearTimeout(timer);
  }, [account, bank, edited]);

  const changeAccount = (next: string) => {
    setAccount(formatAccount(next));
    setBank(undefined);
    setStatus("idle");
    setEdited(true);
  };

  const changeBank = (next: string) => {
    setBank(next);
    setStatus("idle");
    setEdited(true);
  };

  const found = status === "found";
  const reported = found && account === REPORTED;

  return (
    <>
      <main className="flex flex-1 flex-col">
        <p className="px-screen-margin pt-20 text-label-md text-neutral-subtle">1/2</p>
        <BodyTitle variant="page" title={"받는 계좌를\n입력할게요"} className="pt-8" />

        <div className="flex flex-col gap-24 px-screen-margin">
          <Input
            label="계좌번호"
            placeholder="123-4567-890123"
            inputMode="numeric"
            autoComplete="off"
            value={account}
            onChange={(e) => changeAccount(e.target.value)}
            onClear={() => changeAccount("")}
            description={bank ? undefined : "계좌번호를 넣으면 은행을 찾아 드려요"}
            invalid={status === "notFound"}
            errorMessage="계좌번호와 은행을 다시 확인해 주세요"
          />
          {bank && (
            <Select
              label="은행"
              description="계좌번호로 찾은 은행이에요. 다르면 바꿔 주세요."
              sheetTitle="은행"
              options={BANKS.map((name) => ({ value: name, label: name }))}
              value={bank}
              onValueChange={changeBank}
            />
          )}
        </div>

        {!account && (
          <ListItem
            className="mt-12"
            title={COPIED}
            description="복사한 계좌번호"
            suffix={
              <Button size="sm" variant="secondary" onClick={() => changeAccount(COPIED)}>
                붙여넣기
              </Button>
            }
          />
        )}

        <div aria-live="polite" className="pt-16">
          {found && <ListItem variant="info" title="받는 분" suffix={RECIPIENT} />}
          {status === "checking" && (
            <p className="flex items-center gap-8 px-screen-margin py-8 text-body-md text-neutral-muted">
              <Spinner size="sm" aria-hidden />
              받는 분을 확인하고 있어요
            </p>
          )}
        </div>

        {/* 배너가 뜨면 하단 고정 영역이 그만큼 높아진다. 같은 높이를 비워 마지막 내용이 가려지지 않게 한다 */}
        {reported && (
          <div aria-hidden className="invisible pt-12">
            <ReportBanner />
          </div>
        )}
        <BottomFixedSpacer />
      </main>

      <BottomFixed>
        <div className="flex flex-col gap-12">
          {/* 배너 inset은 좌우 여백을 스스로 두므로 하단 고정 영역 여백만큼 되돌려 버튼과 폭을 맞춘다 */}
          {reported && (
            <div className="-mx-screen-margin">
              <ReportBanner />
            </div>
          )}
          <Button disabled={!found}>다음</Button>
        </div>
      </BottomFixed>
    </>
  );
}

function ReportBanner() {
  return (
    <Banner
      variant="inset"
      tone="critical"
      className="mt-0"
      title="사기 신고가 있는 계좌예요"
      description="최근 3개월 동안 3번 신고됐어요. 판매자를 다시 확인해 주세요."
    />
  );
}
