"use client";

// 브리프: briefs/261230-auto-transfer.md
// 화면 성격: 입력
// 상황: 돈, 계좌, 유의사항, 위험한 행동
// 상태 장면: 정상 · 기다림(등록 중, 4초가 넘으면 버튼 위에 안내 문장, 10초가 넘으면 실패) · 실패(등록 실패를 Toast로 알리고 입력은 그대로)

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { BodyTitle } from "@/components/ui/body-title";
import { BulletInfo, BulletStrong } from "@/components/ui/bullet-info";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { DateInput } from "@/components/ui/date-input";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";
import { Select } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패"] as const;

const MAX_AMOUNT = 1_000_000;
// 예시 화면의 오늘. 볼 때마다 결과가 달라지지 않게 고정한다
const TODAY = new Date(2026, 11, 30);
const TOMORROW = new Date(2026, 11, 31);

// 기다림 안내 문장이 나오는 때 · 실패로 바꾸는 때(docs/UX.md "로딩")
const WAIT_MESSAGE_MS = 4_000;
const TIMEOUT_MS = 10_000;
const RESPONSE_MS = 2_000;

const ACCOUNTS = [
  { value: "living", bank: "딸깍은행", number: "123-456-789012", name: "생활비 통장", balance: "1,250,000원" },
  { value: "salary", bank: "새벽은행", number: "2345-67-890123", name: "월급 통장", balance: "3,480,000원" },
  { value: "spare", bank: "구름은행", number: "345-678901-23", name: "비상금 통장", balance: "80,000원" },
].map((a) => ({
  value: a.value,
  label: `${a.bank} ${a.number}`,
  description: `${a.name} · 잔액 ${a.balance}`,
  icon: <Avatar size="sm" name={a.bank} />,
}));

const DAYS = Array.from({ length: 28 }, (_, i) => ({ value: String(i + 1), label: `${i + 1}일` }));

type Form = { amount: string; account: string; day?: string; end: "none" | "date"; endDate?: Date };

const EMPTY: Form = { amount: "", account: "living", end: "none" };
const FILLED: Form = { amount: "300,000", account: "living", day: "25", end: "none" };

// 앞 단계(받는 분 고르기)에 갔다 돌아와도 넣은 내용을 지킨다(docs/UX.md "뒤로가기와 닫기는 다르다")
const kept: { form: Form } = { form: EMPTY };

const plain = (v: string) => v.replace(/[,\s원]/g, "");

// 숫자면 쉼표를 넣고, 다른 글자가 섞이면 막지 않고 그대로 받아 칸을 벗어날 때 알린다
function formatAmount(v: string) {
  const p = plain(v);
  if (p === "") return "";
  return /^\d+$/.test(p) ? p.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+$)/g, ",") : v;
}

function amountErrorOf(v: string) {
  const p = plain(v);
  if (p === "") return undefined;
  if (!/^\d+$/.test(p)) return "금액을 숫자로 입력해 주세요";
  if (Number(p) < 1) return "1원 이상 입력해 주세요";
  if (Number(p) > MAX_AMOUNT) return "1,000,000원 이하로 입력해 주세요";
  return undefined;
}

function firstSendDate(day: string) {
  const d = Number(day);
  return new Date(TODAY.getFullYear(), TODAY.getMonth() + (d > TODAY.getDate() ? 0 : 1), d);
}

const dateText = (d: Date) =>
  `${d.getFullYear() === TODAY.getFullYear() ? "" : `${d.getFullYear()}년 `}${d.getMonth() + 1}월 ${d.getDate()}일`;

const notifyFailure = () => toast("등록하지 못했으니 조금 뒤에 다시 시도해 주세요", { duration: 6_000 });

function AutoTransfer({ scene }: { scene: string }) {
  const router = useRouter();
  const [form, setForm] = useState<Form>(scene === "정상" ? kept.form : FILLED);
  const [amountChecked, setAmountChecked] = useState(false);
  const [submitting, setSubmitting] = useState(scene === "기다림");
  const [slow, setSlow] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const update = (patch: Partial<Form>) => {
    const next = { ...form, ...patch };
    setForm(next);
    if (scene === "정상") kept.form = next;
  };

  // Toast 기본 자리는 하단 고정 버튼과 겹친다. 이 화면에서만 버튼 위로 올린다(docs/UX.md "일시 알림")
  useEffect(() => {
    const viewport = formRef.current?.closest<HTMLElement>("[data-app-viewport]");
    viewport?.style.setProperty("--toast-bottom", "calc(var(--bottom-fixed-height) + var(--space-12))");
    return () => void viewport?.style.removeProperty("--toast-bottom");
  }, []);

  useEffect(() => {
    if (scene === "실패") notifyFailure();
  }, [scene]);

  useEffect(() => {
    if (!submitting) return;
    const finish = (after: () => void) => () => {
      setSubmitting(false);
      setSlow(false);
      after();
    };
    const timers = [
      setTimeout(() => setSlow(true), WAIT_MESSAGE_MS),
      scene === "기다림"
        ? setTimeout(finish(notifyFailure), TIMEOUT_MS)
        : setTimeout(
            finish(() => {
              if (scene === "실패") return notifyFailure();
              // 등록 완료 화면은 이번에 만들지 않아 알림으로 대신하고 처음 모습으로 돌린다
              toast("자동이체를 등록했어요");
              kept.form = EMPTY;
              setForm(EMPTY);
              setAmountChecked(false);
            }),
            RESPONSE_MS,
          ),
    ];
    return () => timers.forEach(clearTimeout);
  }, [submitting, scene]);

  const amountError = amountErrorOf(form.amount);
  const first = form.day ? firstSendDate(form.day) : undefined;
  const endTooEarly = form.end === "date" && !!form.endDate && !!first && form.endDate < first;
  const filled = plain(form.amount) !== "" && !!form.day && (form.end === "none" || !!form.endDate);

  const submit = () => {
    setAmountChecked(true);
    const errorId = amountError ? "amount" : endTooEarly ? "end-date" : undefined;
    if (errorId) {
      const field = formRef.current?.querySelector<HTMLElement>(`#${errorId}`);
      field?.focus();
      field?.scrollIntoView({ block: "center" });
      return;
    }
    setSubmitting(true);
  };

  return (
    <>
      <TopBar title="자동이체 등록" left={<TopBarBackButton onClick={() => router.back()} />} />
      <main className="flex flex-1 flex-col">
        {/* 등록하는 동안 모양은 그대로 두고 입력만 막는다 */}
        <div ref={formRef} inert={submitting}>
          <BodyTitle title={"자동이체를\n등록할게요"} description="보낼 금액과 날을 정해 주세요" />
          <ListItem variant="info" title="받는 분" suffix="김영희" />
          <ListItem variant="info" title="받는 계좌" suffix="구름은행 987-654321-01" />
          <Divider variant="thick" className="my-32" />
          <div className="flex flex-col gap-24 px-screen-margin">
            <Input
              id="amount"
              label="보낼 금액"
              inputMode="numeric"
              autoComplete="off"
              placeholder="300,000"
              suffix="원"
              value={form.amount}
              onChange={(e) => update({ amount: formatAmount(e.target.value) })}
              onBlur={() => setAmountChecked(form.amount !== "")}
              onClear={() => update({ amount: "" })}
              description="한 번에 1,000,000원까지 보낼 수 있어요"
              invalid={amountChecked && !!amountError}
              errorMessage={amountError}
            />
            <Select
              variant="card"
              label="출금 계좌"
              options={ACCOUNTS}
              value={form.account}
              onValueChange={(account) => update({ account })}
            />
            <Select
              label="매달 보내는 날"
              placeholder="25일"
              options={DAYS}
              value={form.day ?? ""}
              onValueChange={(day) => update({ day })}
              description="1일부터 28일까지 고를 수 있어요"
            />
            <div className="flex flex-col gap-8">
              <span id="end-label" className="text-label-md font-(--field-label-font-weight) text-neutral">
                끝나는 때
              </span>
              <RadioGroup
                aria-labelledby="end-label"
                className="gap-8"
                value={form.end}
                onValueChange={(end) => update({ end: end as Form["end"] })}
              >
                <RadioGroupItem value="none" label="정하지 않음" />
                <RadioGroupItem value="date" label="날짜 정하기" />
              </RadioGroup>
            </div>
            {form.end === "date" && (
              <DateInput
                id="end-date"
                label="끝나는 날"
                placeholder="2027.12.31"
                value={form.endDate}
                onValueChange={(endDate) => update({ endDate })}
                disabledDates={{ before: first ?? TOMORROW }}
                description={first ? `처음 보내는 ${dateText(first)}부터 고를 수 있어요` : "내일부터 고를 수 있어요"}
                invalid={endTooEarly}
                errorMessage={first && `처음 보내는 ${dateText(first)}이나 그 뒤로 골라 주세요`}
              />
            )}
          </div>
          <div className="px-screen-margin pt-32">
            <Card variant="weak">
              <CardTitle>유의사항</CardTitle>
              <BulletInfo
                items={[
                  {
                    text: (
                      <>
                        보내는 날 출금 계좌에 잔액이 모자라면 <BulletStrong>그달은 보내지 않아요</BulletStrong>
                      </>
                    ),
                  },
                ]}
              />
            </Card>
          </div>
        </div>
        {slow && <div aria-hidden className="h-32" />}
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <div className="flex flex-col gap-12">
          <p role="status" className={slow ? "text-center text-caption text-neutral-subtle" : "sr-only"}>
            {slow && "자동이체를 등록하고 있어요"}
          </p>
          <Button disabled={!filled} loading={submitting} onClick={submit}>
            등록하기
          </Button>
        </div>
      </BottomFixed>
    </>
  );
}

export default function Page() {
  return <ScreenFrame states={STATES}>{(state) => <AutoTransfer key={state} scene={state} />}</ScreenFrame>;
}
