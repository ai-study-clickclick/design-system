"use client";

// v0.2: 사람 피드백 1차 · 2차 반영(evals/261223-1nah.md "#13 2회차")
// 상태 장면: 정상 · 은행(계좌번호를 다 넣은 뒤, 추천 은행) · 입력(은행까지 고른 뒤) · 신고(신고가 있는 계좌에서 "다음"을 누른 뒤) · 기다림("다음"을 누른 뒤) · 실패(계좌를 찾지 못함)
// 받는 분 이름은 이 화면에 두지 않고 다음 화면(금액 입력)에서 보여 준다. 신고가 있는 계좌만 시트에서 이름을 먼저 묻는다

import { useEffect, useState } from "react";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Stepper } from "@/components/ui/stepper";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { NameLogo } from "./name-logo";
import { ReportSheet } from "./report-sheet";

export const STATES = ["정상", "은행", "입력", "신고", "기다림", "실패"] as const;

// 예시 값은 모두 지어낸 값이다
const COPIED = "352-0187-663013";
const REPORTED = "110-4825-907316";
const RECIPIENT = "김하늘";
const BANKS = ["모아은행", "딸깍은행", "새봄은행", "바다은행", "한결은행", "도토리은행", "푸른저축은행"];
// 계좌번호 자릿수로 짐작한 은행. 가능성이 높은 순서
const RECOMMENDED = BANKS.slice(0, 3);

const RECENTS = [
  { name: "박하늘", bank: "모아은행", account: "352-0187-663019", masked: "352-****-663019" },
  { name: "이도윤", bank: "딸깍은행", account: "100-2381-554821", masked: "100-****-554821" },
  { name: "정새봄", bank: "새봄은행", account: "110-4829-033170", masked: "110-****-033170" },
  { name: "최가온", bank: "바다은행", account: "333-3072-214508", masked: "333-****-214508" },
];

const MIN_DIGITS = 10;
const MAX_DIGITS = 14;
// "다음"을 누르면 계좌를 확인한다. 1초 안에 끝나면 버튼 안 표시는 나오지 않는다(docs/UX.md "로딩")
const CHECK_DELAY = 500;

const digitsOf = (value: string) => value.replace(/\D/g, "").slice(0, MAX_DIGITS);

/** 어떻게 넣든 하이픈을 자동으로 맞춘다 */
function formatAccount(value: string) {
  const d = digitsOf(value);
  return [d.slice(0, 3), d.slice(3, 7), d.slice(7)].filter(Boolean).join("-");
}

type Initial = { account?: string; bank?: string; notFound?: boolean; loading?: boolean; reportOpen?: boolean };

const SCENES: Record<string, Initial> = {
  정상: {},
  은행: { account: COPIED },
  입력: { account: COPIED, bank: BANKS[0] },
  신고: { account: REPORTED, bank: BANKS[2], reportOpen: true },
  기다림: { account: COPIED, bank: BANKS[0], loading: true },
  실패: { account: "352-0187-6630", bank: BANKS[0], notFound: true },
};

export const render = (state: string) => <AccountForm key={state} initial={SCENES[state]} />;

function AccountForm({ initial }: { initial: Initial }) {
  const [account, setAccount] = useState(initial.account ?? "");
  const [bank, setBank] = useState(initial.bank);
  const [notFound, setNotFound] = useState(initial.notFound ?? false);
  const [checking, setChecking] = useState(false);
  const [reportOpen, setReportOpen] = useState(initial.reportOpen ?? false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const loading = checking || (initial.loading ?? false);

  const accountDone = digitsOf(account).length >= MIN_DIGITS;

  // 다음 단계(금액 입력)는 범위 밖이라, 신고가 없는 계좌는 확인이 끝나도 이 화면에 머문다
  useEffect(() => {
    if (!checking) return;
    const timer = setTimeout(() => {
      setChecking(false);
      if (account === REPORTED) setReportOpen(true);
    }, CHECK_DELAY);
    return () => clearTimeout(timer);
  }, [checking, account]);

  const change = (next: { account?: string; bank?: string }) => {
    if (next.account !== undefined) setAccount(next.account);
    setBank(next.bank);
    setNotFound(false);
  };

  return (
    <>
      <TopBar title="송금" left={<TopBarCloseButton onClick={() => account && !loading && setLeaveOpen(true)} />} />
      <Stepper value={1} total={2} />

      {/* "다음"을 처리하는 동안에는 모양을 그대로 두고 눌러도 반응하지 않게 한다(docs/UX.md "요소의 상태") */}
      <main inert={loading} className="flex flex-1 flex-col">
        <BodyTitle variant="page" title={"받는 계좌를\n입력할게요"} />

        <div className="flex flex-col gap-24 px-screen-margin">
          <Input
            label="계좌번호"
            placeholder="123-4567-890123"
            inputMode="numeric"
            autoComplete="off"
            value={account}
            onChange={(e) => change({ account: formatAccount(e.target.value) })}
            onClear={() => change({ account: "" })}
            invalid={notFound}
            errorMessage="계좌번호와 은행을 다시 확인해 주세요"
          />

          {accountDone && (
            <div className="flex flex-col gap-12">
              <Select
                label="은행"
                placeholder="은행 선택"
                sheetTitle="은행"
                options={BANKS.map((name) => ({
                  value: name,
                  icon: <NameLogo name={name} />,
                  // 입력칸에는 작은 로고를 이름 앞에 둔다. 시트 목록에는 앞에 큰 로고가 따로 있어 숨긴다
                  label: (
                    <span className="flex items-center gap-8">
                      <span className="in-data-[slot=list-item]:hidden">
                        <NameLogo name={name} size="xs" />
                      </span>
                      {name}
                    </span>
                  ),
                }))}
                value={bank ?? ""}
                onValueChange={(next) => change({ bank: next })}
              />
              {!bank && (
                <div role="group" aria-label="추천 은행" className="flex flex-wrap gap-8">
                  {RECOMMENDED.map((name) => (
                    <Chip key={name} className="gap-6 pl-8" onClick={() => change({ bank: name })}>
                      <NameLogo name={name} size="xs" />
                      {name}
                    </Chip>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {!account && (
          <>
            <Button size="sm" variant="secondary" className="mt-16 self-center" onClick={() => change({ account: COPIED })}>
              {COPIED} 복사한 계좌 붙여넣기
            </Button>

            <Divider variant="thick" className="mt-32" />

            <section aria-labelledby="recent-title" className="flex flex-col pt-32">
              <BodyTitle variant="section" title="최근 보낸 분" id="recent-title" className="pb-0" />
              <ul>
                {RECENTS.map((r) => (
                  <li key={r.account}>
                    <ListItem
                      size="md"
                      prefix={<NameLogo name={r.name} />}
                      title={r.name}
                      description={`${r.bank} ${r.masked}`}
                      onClick={() => change({ account: r.account, bank: r.bank })}
                    />
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        <BottomFixedSpacer />
      </main>

      <BottomFixed>
        <Button disabled={!accountDone || !bank || notFound} loading={loading} onClick={() => setChecking(true)}>
          다음
        </Button>
      </BottomFixed>

      <ReportSheet open={reportOpen} onOpenChange={setReportOpen} recipient={RECIPIENT} account={`${bank ?? ""} ${account}`} />

      <Modal open={leaveOpen} onOpenChange={setLeaveOpen} title="송금을 그만둘까요?" description="입력한 계좌번호와 은행이 지워져요">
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
