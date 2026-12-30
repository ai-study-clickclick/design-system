"use client";

// 브리프: briefs/261230-address-change.md
// 화면 성격: 입력
// 상황: 시간 제한, 돈, 유의사항, 민감 정보
// 상태 장면: 정상 · 기다림 · 실패

import { useEffect, useRef, useState } from "react";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ListItem } from "@/components/ui/list-item";
import { Modal, ModalAction, ModalCancel, ModalFooter } from "@/components/ui/modal";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";
import { TextButton } from "@/components/ui/text-button";
import { toast } from "@/components/ui/toast";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패"] as const;
type State = (typeof STATES)[number];

const REQUESTS = ["문 앞에 놓아 주세요", "직접 받을게요", "경비실에 맡겨 주세요", "택배함에 넣어 주세요", "배송 전에 연락해 주세요"];

// 받는 분 · 휴대폰 번호는 주문할 때 넣은 값을 미리 채운다
const SAVED = { name: "이포근", phone: "010-1234-5678", address: "", detail: "", request: REQUESTS[0] };
// 주소 검색 화면은 이번에 만들지 않아, 누르면 고르고 돌아온 것처럼 이 주소를 채운다
const FOUND_ADDRESS = "딸깍시 포근로 12";
const FILLED = { ...SAVED, address: FOUND_ADDRESS, detail: "101동 1203호" };

const formatPhone = (value: string) => {
  const d = value.replace(/\D/g, "");
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
};
const isPhone = (value: string) => /^010-\d{4}-\d{4}$/.test(value);

const showFailure = () => toast("배송지를 바꾸지 못했으니 조금 뒤에 다시 시도해 주세요", { duration: 6000 });

function AddressChange({ state }: { state: State }) {
  const [form, setForm] = useState(state === "정상" ? SAVED : FILLED);
  const [sending, setSending] = useState(state === "기다림");
  const [touched, setTouched] = useState({ name: false, phone: false });
  const [leaving, setLeaving] = useState(false);
  const saved = useRef(SAVED);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const root = useRef<HTMLElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  // Toast 기본 자리가 하단 고정 버튼과 겹쳐, 이 화면에서만 버튼 위 12에 띄운다
  useEffect(() => {
    const viewport = root.current?.closest<HTMLElement>("[data-app-viewport]");
    viewport?.style.setProperty("--toast-bottom", "calc(var(--bottom-fixed-height) + var(--space-12))");
    return () => {
      viewport?.style.removeProperty("--toast-bottom");
    };
  }, []);
  useEffect(() => {
    if (state === "실패") showFailure();
  }, [state]);

  const set = (patch: Partial<typeof SAVED>) => setForm((cur) => ({ ...cur, ...patch }));
  const nameError = touched.name && !form.name.trim();
  const phoneError = touched.phone && !isPhone(form.phone);
  const ready = Boolean(form.name.trim() && isPhone(form.phone) && form.address);
  const changed = JSON.stringify(form) !== JSON.stringify(saved.current);

  const findAddress = () => set({ address: FOUND_ADDRESS });
  const submit = () => {
    setSending(true);
    timer.current = setTimeout(() => {
      setSending(false);
      if (state === "실패") return showFailure();
      saved.current = form;
      toast("배송지를 바꿨어요");
    }, 2000);
  };

  return (
    <>
      <TopBar title="배송지 변경" left={<TopBarBackButton onClick={() => changed && setLeaving(true)} />} />
      <main ref={root} className="flex flex-1 flex-col">
        <Banner description="오늘 오후 3시까지 바꿀 수 있어요" />
        <BodyTitle title={"배송지를\n바꿀게요"} description="새 주소를 넣으면 버튼을 누를 수 있어요" />
        <ListItem title="포근한 겨울 이불 세트" description="12월 28일에 주문했어요" />
        <Divider variant="thick" className="my-32" />
        {/* 보내는 동안에는 모양을 그대로 두고 눌러도 반응하지 않게 한다 */}
        <div inert={sending} className="flex flex-col gap-24 px-screen-margin">
          <Input
            label="받는 분"
            autoComplete="name"
            placeholder="이포근"
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
            onClear={() => set({ name: "" })}
            onBlur={() => setTouched((cur) => ({ ...cur, name: true }))}
            invalid={nameError}
            errorMessage="받는 분 이름을 입력해 주세요"
          />
          <Input
            label="휴대폰 번호"
            type="tel"
            autoComplete="tel"
            placeholder="010-1234-5678"
            value={form.phone}
            onChange={(e) => set({ phone: formatPhone(e.target.value) })}
            onClear={() => set({ phone: "" })}
            onBlur={() => setTouched((cur) => ({ ...cur, phone: true }))}
            invalid={phoneError}
            errorMessage="휴대폰 번호 11자리를 확인해 주세요"
          />
          <Input
            label="새 주소"
            readOnly
            placeholder="딸깍시 포근로 12"
            value={form.address}
            onClick={findAddress}
            description="제주 · 섬 · 산간 지역은 배송비 3,000원이 더 들어요"
            suffix={
              <TextButton tone="brand" onClick={findAddress}>
                주소 찾기
              </TextButton>
            }
          />
          <Input
            label="상세 주소 (선택)"
            autoComplete="address-line2"
            placeholder="101동 1203호"
            value={form.detail}
            onChange={(e) => set({ detail: e.target.value })}
            onClear={() => set({ detail: "" })}
          />
          <Field label="배송 요청 사항" inputId="request" messageId="request-message">
            <RadioGroup id="request" aria-label="배송 요청 사항" className="gap-8" value={form.request} onValueChange={(request) => set({ request })}>
              {REQUESTS.map((request) => (
                <RadioGroupItem key={request} value={request} label={request} />
              ))}
            </RadioGroup>
          </Field>
        </div>
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button disabled={!ready} loading={sending} onClick={submit}>
          배송지 바꾸기
        </Button>
      </BottomFixed>
      <Modal open={leaving} onOpenChange={setLeaving} title="이 화면에서 나갈까요?" description="입력한 내용이 사라져요">
        <ModalFooter>
          <ModalCancel asChild>
            <Button size="md" variant="secondary">계속 쓰기</Button>
          </ModalCancel>
          <ModalAction asChild>
            <Button size="md">나가기</Button>
          </ModalAction>
        </ModalFooter>
      </Modal>
    </>
  );
}

export default function Page() {
  return <ScreenFrame states={STATES}>{(state) => <AddressChange key={state} state={state as State} />}</ScreenFrame>;
}
