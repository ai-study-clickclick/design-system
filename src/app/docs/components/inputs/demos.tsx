"use client";

import { useState } from "react";
import { addDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Search } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Avatar } from "@/components/ui/avatar";
import { Agreement, requiredChecked, type AgreementItem } from "@/components/ui/agreement";
import { Button } from "@/components/ui/button";
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox";
import { Divider } from "@/components/ui/divider";
import { Chip, ChipGroup, ChipGroupItem } from "@/components/ui/chip";
import { Counter } from "@/components/ui/counter";
import { DateInput } from "@/components/ui/date-input";
import { Input } from "@/components/ui/input";
import { NumberKeypad } from "@/components/ui/number-keypad";
import { ListItem } from "@/components/ui/list-item";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Board, Example, Grid, Part, Phone } from "../gallery";

const banks = [
  { value: "kb", label: "국민은행" },
  { value: "shinhan", label: "신한은행" },
  { value: "woori", label: "우리은행" },
  { value: "hana", label: "하나은행" },
  { value: "toss", label: "토스뱅크" },
];

export function InputStates() {
  const [query, setQuery] = useState("김하늘");
  return (
    <Grid>
      <Phone label="기본 · 도움말">
        <Input label="받는 분 이름" placeholder="김딸깍" description="계좌 예금주 이름과 같아야 해요" />
      </Phone>
      <Phone label="입력됨">
        <Input label="받는 분 이름" defaultValue="김딸깍" />
      </Phone>
      <Phone label="invalid · 오류 문구">
        <Input label="계좌번호" defaultValue="1234-56" invalid errorMessage="계좌번호를 다시 확인해 주세요" inputMode="numeric" />
      </Phone>
      <Phone label="disabled">
        <Input label="예금주" defaultValue="김딸깍" disabled />
      </Phone>
      <Phone label="suffix · 단위">
        <Input label="보낼 금액" placeholder="0" suffix="원" inputMode="numeric" />
      </Phone>
      <Phone label="prefix · 아이콘 · 검색(라벨 없음)">
        <Input aria-label="검색" placeholder="은행 · 증권사 이름" prefix={<Search className="size-20" aria-hidden />} />
      </Phone>
      <Phone label="onClear · 지우기 버튼(입력하는 중에만)">
        <Input aria-label="받는 사람 검색" placeholder="받는 사람 이름" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery("")} prefix={<Search className="size-20" aria-hidden />} />
      </Phone>
    </Grid>
  );
}

export function DateInputDemo() {
  return (
    <Grid>
      <Phone label="기본 · 누르면 바텀시트 캘린더">
        <DateInput label="이체 예약일" placeholder="2026.12.31" description="오늘 이후 날짜만 고를 수 있어요" disabledDates={{ before: new Date() }} />
      </Phone>
      <Phone label="입력됨">
        <DateInput label="생년월일" defaultValue={new Date(1995, 4, 12)} />
      </Phone>
      <Phone label="invalid">
        <DateInput label="만기일" placeholder="2027.06.30" invalid errorMessage="만기일을 골라 주세요" />
      </Phone>
    </Grid>
  );
}

export function TextareaDemo() {
  const [text, setText] = useState("");
  return (
    <Grid>
      <Phone label="autoSize=true(기본) · maxLength">
        <Textarea
          label="문의 내용"
          placeholder="이체 한도는 어떻게 늘리나요?"
          maxLength={300}
          value={text}
          onChange={(e) => setText(e.target.value)}
          description="글이 늘면 칸도 늘어나요"
        />
      </Phone>
      <Phone label="autoSize=false · 2줄 고정">
        <Textarea label="송금 메모" placeholder="점심값 고마워" autoSize={false} />
      </Phone>
      <Phone label="invalid">
        <Textarea label="해지 사유" invalid errorMessage="사유를 10자 이상 적어 주세요" defaultValue="그냥요" />
      </Phone>
    </Grid>
  );
}

export function SelectDemo() {
  return (
    <Board column>
      <Part>
        <Phone label="variant=box · 기본">
          <Select label="은행" options={banks} placeholder="국민은행" />
        </Phone>
        <Phone label="variant=box · 선택됨">
          <Select label="은행" options={banks} defaultValue="shinhan" />
        </Phone>
        <Phone label="variant=box · invalid">
          <Select label="통신사" options={[]} invalid errorMessage="통신사를 골라 주세요" />
        </Phone>
      </Part>
      <Part title="variant=box · smallIcon · 아이콘 + 글자 한 줄(은행처럼 로고와 이름만 있는 값)">
        <Phone label="variant=box · smallIcon · sheetLayout=grid · 고르기 전">
          <Select label="은행" options={bankLogos} sheetLayout="grid" placeholder="은행 선택" />
        </Phone>
        <Phone label="variant=box · smallIcon · 선택됨(높이 같음)">
          <Select label="은행" options={bankLogos} sheetLayout="grid" defaultValue="ddal" />
        </Phone>
      </Part>
      <Part title="variant=plain · 테두리 없는 작은 선택(정렬 · 기간 필터)">
        <Example label="정렬">
          <Select
            variant="plain"
            sheetTitle="정렬"
            defaultValue="new"
            options={[
              { value: "new", label: "최신순" },
              { value: "old", label: "과거순" },
            ]}
          />
        </Example>
        <Example label="기간">
          <Select
            variant="plain"
            sheetTitle="조회 기간"
            defaultValue="1m"
            options={[
              { value: "1w", label: "1주일" },
              { value: "1m", label: "1개월" },
              { value: "3m", label: "3개월" },
            ]}
          />
        </Example>
      </Part>
      <Part title="variant=card · 아이콘 + 글자 2줄(계좌처럼 기본값이 있고 바꿀 수 있는 값)">
        <Phone label="variant=card · 선택됨">
          <Select variant="card" label="받을 계좌" sheetTitle="어느 계좌로 받을까요?" options={accounts} defaultValue="a" />
        </Phone>
        <Phone label="variant=card · invalid">
          <Select variant="card" label="받을 계좌" options={accounts} defaultValue="b" invalid errorMessage="거래가 멈춘 계좌라 다른 계좌를 골라 주세요" />
        </Phone>
      </Part>
    </Board>
  );
}

// 예시 값은 모두 지어낸 값이다
const accounts = [
  { value: "a", icon: <Avatar size="sm" name="딸깍은행" />, label: "딸깍은행 1002-381-554821", description: "입출금통장" },
  { value: "b", icon: <Avatar size="sm" name="모아은행" />, label: "모아은행 352-0187-6630-13", description: "월급통장" },
];

// 시트 목록에는 40, 고른 값 앞에는 24 아이콘을 쓴다
const bankLogos = [
  { value: "ddal", label: "딸깍은행", initial: "딸" },
  { value: "moa", label: "모아은행", initial: "모" },
  { value: "saebom", label: "새봄은행", initial: "새" },
  { value: "haneul", label: "하늘은행", initial: "하" },
  { value: "badak", label: "바다은행", initial: "바" },
].map(({ initial, ...bank }) => ({
  ...bank,
  icon: <Avatar size="sm" name={bank.label} />,
  smallIcon: <Avatar size="sm" className="size-24" fallback={<span className="text-label-sm">{initial}</span>} />,
}));

export function CheckboxDemo() {
  const items = ["서비스 이용약관 동의(필수)", "개인정보 수집 · 이용 동의(필수)", "마케팅 정보 수신 동의(선택)"];
  const [checked, setChecked] = useState([true, false, false]);
  const all = checked.every(Boolean);
  const some = checked.some(Boolean);
  return (
    <Board column>
      <Part title="variant=square">
        <Example label="size=md · 꺼짐">
          <Checkbox label="동의해요" />
        </Example>
        <Example label="size=md · 켜짐">
          <Checkbox label="동의해요" defaultChecked />
        </Example>
        <Example label="size=md · 일부 선택">
          <Checkbox label="전체 동의" checked="indeterminate" />
        </Example>
        <Example label="size=lg">
          <Checkbox label="전체 동의" size="lg" defaultChecked />
        </Example>
        <Example label="disabled · 꺼짐">
          <Checkbox label="동의해요" disabled />
        </Example>
        <Example label="disabled · 켜짐">
          <Checkbox label="동의해요" disabled defaultChecked />
        </Example>
        <Example label="invalid">
          <Checkbox label="필수 약관 동의" invalid />
        </Example>
      </Part>
      <Part title="variant=ghost · 필수가 아니고 3개 이하">
        <Example label="꺼짐">
          <Checkbox variant="ghost" label="자동 이체 알림" />
        </Example>
        <Example label="켜짐">
          <Checkbox variant="ghost" label="자동 이체 알림" defaultChecked />
        </Example>
        <Example label="size=lg · 켜짐">
          <Checkbox variant="ghost" size="lg" label="자동 이체 알림" defaultChecked />
        </Example>
        <Example label="disabled · 꺼짐">
          <Checkbox variant="ghost" label="자동 이체 알림" disabled />
        </Example>
        <Example label="disabled · 켜짐">
          <Checkbox variant="ghost" label="자동 이체 알림" disabled defaultChecked />
        </Example>
      </Part>
      <Part title="실제 화면">
        <Phone label="약관 동의(부모 square · 자식 ghost)">
          <Checkbox
            size="lg"
            label="전체 동의"
            checked={all ? true : some ? "indeterminate" : false}
            onCheckedChange={() => setChecked(items.map(() => !all))}
          />
          {/* 부모 줄(36)이 자식 줄(32)보다 높고 구분선이 있어 아래가 넓어 보인다. 구분선 위아래를 4로 줄여 시각 보정 */}
          <Divider className="-my-12" />
          <CheckboxGroup>
            {items.map((label, i) => (
              <Checkbox
                key={label}
                variant="ghost"
                label={label}
                checked={checked[i]}
                onCheckedChange={(v) => setChecked(checked.map((c, j) => (j === i ? v === true : c)))}
              />
            ))}
          </CheckboxGroup>
        </Phone>
      </Part>
    </Board>
  );
}

export function RadioDemo() {
  return (
    <Board column>
      <Part title="size">
        <Example label="size=md">
          <RadioGroup defaultValue="a">
            <RadioGroupItem value="a" label="켜짐" />
            <RadioGroupItem value="b" label="꺼짐" />
          </RadioGroup>
        </Example>
        <Example label="size=lg">
          <RadioGroup size="lg" defaultValue="a">
            <RadioGroupItem value="a" label="켜짐" />
            <RadioGroupItem value="b" label="꺼짐" />
          </RadioGroup>
        </Example>
        <Example label="disabled · 켜짐 · 꺼짐">
          <RadioGroup defaultValue="a" disabled>
            <RadioGroupItem value="a" label="켜짐" />
            <RadioGroupItem value="b" label="꺼짐" />
          </RadioGroup>
        </Example>
      </Part>
      <Part title="실제 화면">
        <Phone label="결제 수단 고르기">
          <p className="text-title-sm">결제 수단</p>
          <RadioGroup size="lg" defaultValue="account">
            <RadioGroupItem value="account" label="연결 계좌 · 국민은행 1234" />
            <RadioGroupItem value="card" label="신용카드 · 딸깍카드" />
            <RadioGroupItem value="point" label="딸깍 포인트 · 12,300P" />
            <RadioGroupItem value="phone" label="휴대폰 결제" disabled />
          </RadioGroup>
          {/* 쓸 수 없는 이유는 흐린 비활성 글자가 아니라 따로 읽히는 글자로 둔다 */}
          <p className="text-caption text-neutral-muted">휴대폰 결제는 점검 중이라 지금 쓸 수 없어요. 다른 수단을 골라 주세요.</p>
        </Phone>
      </Part>
    </Board>
  );
}

export function SwitchDemo() {
  return (
    <Board column>
      <Part title="size">
        <Example label="size=sm · 16">
          <Switch size="sm" label="알림" defaultChecked />
        </Example>
        <Example label="size=md · 24(기본)">
          <Switch label="알림" defaultChecked />
        </Example>
        <Example label="size=lg · 32">
          <Switch size="lg" label="알림" defaultChecked />
        </Example>
        <Example label="꺼짐">
          <Switch label="알림" />
        </Example>
        <Example label="disabled · 켜짐">
          <Switch label="알림" disabled defaultChecked />
        </Example>
        <Example label="disabled · 꺼짐">
          <Switch label="알림" disabled />
        </Example>
      </Part>
      <Part title="실제 화면">
        <Phone label="알림 설정(ListItem + Switch)" bare>
          <div className="py-8">
            <ListItem title="입출금 알림" description="돈이 들어오고 나갈 때" suffix={<Switch aria-label="입출금 알림" defaultChecked />} />
            <ListItem title="카드 결제 알림" suffix={<Switch aria-label="카드 결제 알림" defaultChecked />} />
            <ListItem title="혜택 · 이벤트 알림" description="광고성 정보 수신" suffix={<Switch aria-label="혜택 이벤트 알림" />} />
          </div>
        </Phone>
      </Part>
    </Board>
  );
}

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(), to: addDays(new Date(), 6) });
  return (
    <Grid>
      <Phone label='mode="single" · 하루 고르기'>
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </Phone>
      <Phone label='mode="range" · 기간 고르기(거래 내역 조회)'>
        <Calendar mode="range" selected={range} onSelect={setRange} />
      </Phone>
    </Grid>
  );
}

export function ChipDemo() {
  const [amount, setAmount] = useState(0);
  return (
    <Board column>
      <Part title='ChipGroup type="multiple" · variant="outline" · 여러 개 고르기(거래 종류 필터)'>
        <Example label='layout="wrap"'>
          <ChipGroup type="multiple" defaultValue={["in"]} aria-label="거래 종류">
            {[
              ["in", "입금"],
              ["out", "출금"],
              ["auto", "자동이체"],
              ["card", "카드 결제"],
            ].map(([v, l]) => (
              <ChipGroupItem key={v} value={v}>
                {l}
              </ChipGroupItem>
            ))}
          </ChipGroup>
        </Example>
      </Part>
      <Part title='ChipGroup type="multiple" · variant="outline" · 여러 개 고르기(카테고리)' column>
        <Example label='layout="scroll" · 가로로 넘김' grow>
          <div className="w-(--gallery-content-width)">
            <ChipGroup type="multiple" layout="scroll" defaultValue={["food"]} aria-label="카테고리">
              {["식비", "카페", "교통", "쇼핑", "문화", "의료", "통신"].map((l, i) => (
                <ChipGroupItem key={l} value={i === 0 ? "food" : l}>
                  {l}
                </ChipGroupItem>
              ))}
            </ChipGroup>
          </div>
        </Example>
        <Example label="disabled">
          <ChipGroup type="single" defaultValue="a" aria-label="예시" disabled>
            <ChipGroupItem value="a">켜짐</ChipGroupItem>
            <ChipGroupItem value="b">꺼짐</ChipGroupItem>
          </ChipGroup>
        </Example>
      </Part>
      <Part title="실제 화면">
        <Phone label="Chip 단독 · 누르면 바로 실행(금액 빠른 입력)">
          <Input label="보낼 금액" value={amount ? amount.toLocaleString() : ""} placeholder="0" suffix="원" readOnly />
          <div className="flex gap-8">
            {[10000, 50000, 100000].map((n) => (
              <Chip key={n} onClick={() => setAmount((v) => v + n)}>
                +{n / 10000}만
              </Chip>
            ))}
          </div>
        </Phone>
      </Part>
    </Board>
  );
}

export function CounterDemo() {
  const [people, setPeople] = useState(2);
  const [count, setCount] = useState(1);
  return (
    <Grid>
      <Phone label="기본 · 최솟값에서 − 꺼짐">
        <Counter label="수량" value={count} onValueChange={setCount} min={1} max={10} />
      </Phone>
      <Phone label="unit · 단위 붙이기">
        <Counter label="인원" unit="명" value={people} onValueChange={setPeople} min={1} max={8} />
      </Phone>
      <Phone label="disabled">
        <Counter label="수량" value={1} onValueChange={() => {}} disabled />
      </Phone>
      <Phone label="실제 화면 · 예약 인원" bare>
        <div className="py-8">
          <ListItem title="어른" description="만 13세 이상" suffix={<Counter label="어른" unit="명" value={people} onValueChange={setPeople} min={1} max={8} />} />
          <ListItem title="어린이" description="만 2세 ~ 12세" suffix={<Counter label="어린이" unit="명" value={count - 1} onValueChange={(v) => setCount(v + 1)} min={0} max={8} />} />
        </div>
      </Phone>
    </Grid>
  );
}

export function NumberKeypadDemo() {
  const [pin, setPin] = useState("");
  const [amount, setAmount] = useState("");
  return (
    <Grid>
      <Phone label="간편 비밀번호 · 자판(전체 삭제)" screen>
        <div className="flex flex-1 flex-col items-center justify-center gap-24 px-16">
          <p className="text-title-md text-neutral">비밀번호를 눌러 주세요</p>
          {/* 견본용 비밀번호 점: 넣은 자리는 채운 점, 남은 자리는 테두리 점 */}
          <div aria-label={`6자리 중 ${pin.length}자리 입력`} role="status" className="flex gap-16">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={i < pin.length ? "size-12 rounded-full bg-neutral-solid" : "size-12 rounded-full border-2 border-neutral-weak"} />
            ))}
          </div>
        </div>
        <NumberKeypad
          className="pb-16"
          onKeyPress={(d) => setPin((v) => (v.length < 6 ? v + d : v))}
          onDelete={() => setPin((v) => v.slice(0, -1))}
          extraKey={{ label: "전체 삭제", onPress: () => setPin("") }}
        />
      </Phone>
      <Phone label='금액 입력 · extraKey "00"' screen>
        <div className="flex flex-1 flex-col justify-center gap-8 px-20">
          <p className="text-body-md text-neutral-muted">얼마를 보낼까요?</p>
          <p className={amount ? "text-title-lg text-neutral" : "text-title-lg text-placeholder"}>{amount ? `${Number(amount).toLocaleString()}원` : "0원"}</p>
        </div>
        <NumberKeypad
          onKeyPress={(d) => setAmount((v) => (v === "" && d === "0" ? v : (v + d).slice(0, 10)))}
          onDelete={() => setAmount((v) => v.slice(0, -1))}
          extraKey={{ label: "00", onPress: () => setAmount((v) => (v ? (v + "00").slice(0, 10) : v)) }}
        />
        <div className="px-16 pt-component-default pb-16">
          <Button className="w-full" disabled={!amount}>
            다음
          </Button>
        </div>
      </Phone>
    </Grid>
  );
}

const agreementItems: AgreementItem[] = [
  { id: "terms", label: "서비스 이용약관", required: true, onView: () => {} },
  { id: "privacy", label: "개인정보 수집 · 이용", required: true, onView: () => {} },
  { id: "age", label: "만 14세 이상입니다", required: true },
  { id: "marketing", label: "혜택 알림 받기", onView: () => {} },
];

export function AgreementDemo() {
  const [value, setValue] = useState<string[]>(["terms"]);
  return (
    <Grid>
      <Phone label="필수 · 선택 · 보기 화살표 · 필수를 다 골라야 다음" screen>
        <div className="flex flex-1 flex-col gap-24 px-16 pt-nav-to-large-title">
          <p className="text-title-lg whitespace-pre-line">{"서비스를 이용하려면\n약관에 동의해야 합니다"}</p>
          <Agreement items={agreementItems} value={value} onValueChange={setValue} />
        </div>
        <div className="px-16 pt-component-default pb-16">
          <Button className="w-full" disabled={!requiredChecked(agreementItems, value)}>
            동의하고 계속하기
          </Button>
        </div>
      </Phone>
    </Grid>
  );
}
