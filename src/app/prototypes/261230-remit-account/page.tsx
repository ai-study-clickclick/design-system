"use client";

// 브리프: briefs/261230-remit-account.md
// 화면 성격: 입력(송금 흐름의 첫 단계. 입력 단계가 받는 계좌 · 금액 둘이라 단계 표시를 두지 않는다)
// 상태 장면: 정상 · 기다림(받는 분 확인 중) · 실패(계좌번호와 은행이 맞지 않음) · 신고 계좌

import { useEffect, useState } from "react";
import { ClipboardPaste, TriangleAlert } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { TextButton } from "@/components/ui/text-button";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패", "신고 계좌"] as const;

// 모두 지어낸 은행 · 계좌 · 이름이다
const BANKS = ["딸깍은행", "새봄은행", "푸른은행", "나무은행", "구름은행", "노을은행", "달빛은행", "별빛은행", "바다은행"];
const COPIED = "123-456-789012";
const REPORTED = "987-654-321098";
const MIN_DIGITS = 10;

// 받는 분 확인에 걸리는 시간(흉내). 표시는 1초 뒤부터 보인다(DESIGN.md "로딩과 알림 시간")
const SHOW_WAIT_MS = 1000;
const LOOKUP_MS = 1600;

const OPTIONS = BANKS.map((name) => ({
  value: name,
  label: name,
  icon: <Avatar size="sm" name={name} />,
  smallIcon: <Avatar size="sm" name={name} fallback={<span className="text-label-sm">{name.slice(0, 1)}</span>} className="size-24" />,
}));

const toDigits = (text: string) => text.replace(/[\s-]/g, "");
const isNumber = (text: string) => /^\d*$/.test(toDigits(text));

// 하이픈 · 띄어쓰기는 알아서 맞춘다. 숫자가 아닌 글자는 막지 않고 칸을 벗어날 때 알린다
function format(text: string) {
  if (!isNumber(text)) return text;
  const d = toDigits(text);
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6)].filter(Boolean).join("-");
}

// 계좌번호로 은행을 추천한다(흉내: 첫 숫자로 고른다)
function recommend(text: string) {
  const d = toDigits(text);
  if (!isNumber(text) || d.length < MIN_DIGITS) return undefined;
  return BANKS[(Number(d[0]) + BANKS.length - 1) % BANKS.length];
}

type Scene = { account?: string; bank?: string; waiting?: boolean };

const SCENES: Record<(typeof STATES)[number], Scene> = {
  정상: {},
  기다림: { account: COPIED, waiting: true },
  실패: { account: COPIED, bank: "푸른은행" },
  "신고 계좌": { account: REPORTED },
};

const keyOf = (account: string, bank?: string) => (bank && recommend(account) ? `${toDigits(account)}/${bank}` : "");

function AccountForm({ scene }: { scene: Scene }) {
  const firstAccount = scene.account ?? "";
  const firstKey = keyOf(firstAccount, scene.bank ?? recommend(firstAccount));

  const [account, setAccount] = useState(firstAccount);
  const [pickedBank, setPickedBank] = useState(scene.bank);
  const [slowKey, setSlowKey] = useState(scene.waiting ? firstKey : "");
  const [doneKey, setDoneKey] = useState(scene.waiting ? "" : firstKey);
  const [left, setLeft] = useState(false);
  const [askLeave, setAskLeave] = useState(false);
  const [askReported, setAskReported] = useState(false);

  const recommended = recommend(account);
  const bank = pickedBank ?? recommended;
  const key = keyOf(account, bank);
  const held = scene.waiting && key === firstKey;

  useEffect(() => {
    if (!key || key === doneKey || held) return;
    const slow = setTimeout(() => setSlowKey(key), SHOW_WAIT_MS);
    const done = setTimeout(() => setDoneKey(key), LOOKUP_MS);
    return () => {
      clearTimeout(slow);
      clearTimeout(done);
    };
  }, [key, doneKey, held]);

  const checked = key !== "" && key === doneKey;
  const found = checked && bank === recommended;
  const waiting = key !== "" && !checked && key === slowKey;
  const reported = found && account === REPORTED;

  const error = !isNumber(account)
    ? left && "숫자로 입력해 주세요"
    : left && account !== "" && toDigits(account).length < MIN_DIGITS
      ? `${MIN_DIGITS}자리 이상 입력해 주세요`
      : checked && !found && "계좌번호와 은행을 다시 확인해 주세요";

  const change = (next: string) => {
    setAccount(format(next));
    if (next === "") {
      setPickedBank(undefined);
      setLeft(false);
    }
  };

  // 송금을 시작하기 전 화면은 이번에 만들지 않아, 나가면 처음 모습으로 돌린다
  const leave = () => {
    change("");
    setAskReported(false);
  };

  return (
    <>
      <TopBar title="송금" right={<TopBarCloseButton onClick={() => (account || pickedBank) && setAskLeave(true)} />} />
      <main className="flex flex-1 flex-col">
        <BodyTitle title={"받는 계좌를\n입력할게요"} />
        <div className="flex flex-col gap-24 pb-24">
          <div className="flex flex-col gap-8">
            <Input
              className="px-screen-margin"
              label="계좌번호"
              placeholder="123-456-789012"
              inputMode="numeric"
              autoComplete="off"
              value={account}
              onChange={(e) => change(e.target.value)}
              onBlur={() => setLeft(true)}
              onClear={() => change("")}
              invalid={Boolean(error)}
              errorMessage={error}
            />
            {account === "" && (
              <ListItem
                prefix={<ClipboardPaste aria-hidden className="size-20 text-neutral-subtle" />}
                title={COPIED}
                description="복사한 계좌번호"
                suffix={<span className="text-label-md text-brand-contrast">넣기</span>}
                onClick={() => change(COPIED)}
              />
            )}
          </div>
          <Select
            className="px-screen-margin"
            label="은행"
            placeholder="은행 선택"
            sheetTitle="은행"
            sheetLayout="grid"
            options={OPTIONS}
            value={bank ?? ""}
            onValueChange={setPickedBank}
          />
          <div role="status">
            {waiting && <ListItem prefix={<Spinner size="sm" label="확인하는 중" />} title="받는 분을 확인하고 있어요" />}
            {found && <ListItem prefix={<Avatar size="sm" name="김하늘" />} title="김하늘" description="받는 분" />}
          </div>
        </div>
        {/* 신고 배너는 하단 버튼 바로 위에 붙는다(브리프 메모의 예외). 자리를 차지해 본문을 가리지 않는다 */}
        {reported && (
          <div className="sticky bottom-(--bottom-fixed-height) z-10 mt-auto bg-layer-default">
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
        <Button disabled={!found} onClick={() => reported && setAskReported(true)}>
          다음
        </Button>
      </BottomFixed>

      <BottomSheet
        open={askReported}
        onOpenChange={setAskReported}
        icon={<TriangleAlert />}
        title="이 계좌로 계속 보낼까요?"
        description={"사기 신고가 있는 계좌예요.\n보낸 돈은 돌려받기 어려울 수 있어요."}
        showHandle={false}
        footerLayout="stack"
        footer={
          <>
            <Button className="w-full" onClick={leave}>
              보내지 않기
            </Button>
            <TextButton className="min-h-touch-min-tight" onClick={() => setAskReported(false)}>
              계속 보내기
            </TextButton>
          </>
        }
      />

      <Modal open={askLeave} onOpenChange={setAskLeave} title="송금을 그만둘까요?" description="입력한 계좌는 저장되지 않아요">
        <ModalFooter>
          <ModalCancel asChild>
            <Button variant="secondary" size="md">
              계속하기
            </Button>
          </ModalCancel>
          <ModalAction asChild>
            <Button size="md" onClick={leave}>
              그만두기
            </Button>
          </ModalAction>
        </ModalFooter>
      </Modal>
    </>
  );
}

export default function Page() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => <AccountForm key={state} scene={SCENES[state as (typeof STATES)[number]]} />}
    </ScreenFrame>
  );
}
