"use client";

// 브리프: briefs/261223-youth-savings-done.md · 화면 성격: 완료 안내
// v0.3: 사람 피드백 2차 반영(evals/261223-1nah.md "#8 2회차"). 만기일 · 금리 · 예상 금액만 크게 보이고 나머지는 "세부 정보"로 접는다
// 상태 장면: 정상(완료 안내 화면은 기다림 · 실패 장면을 두지 않는다)

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";

// 예시 값. 계좌번호는 지어낸 값이다
// 예상 금액은 매달 500,000원씩 36번 넣었을 때다. 이자는 단리(500,000 × 5% ÷ 12 × 666), 기여금에 붙는 이자는 뺐다
const KEY_INFO = [
  { label: "만기일", value: "2029년 12월 23일" },
  { label: "금리", value: "연 5%" },
  { label: "예상 금액", value: "20,467,500원" },
];

const ACCOUNT_DETAILS = [
  { label: "계좌번호", value: "딸깍은행 123-456-789012" },
  { label: "한 달에 넣을 수 있는 돈", value: "최대 500,000원" },
];
const EXPECTED_DETAILS = [
  { label: "넣은 돈", value: "18,000,000원" },
  { label: "이자", value: "+1,387,500원" },
  { label: "정부 기여금 (넣은 돈의 6%)", value: "+1,080,000원" },
];

export const render = () => (
  <>
    <TopBar left={<TopBarCloseButton />} />
    <main className="flex flex-1 flex-col">
      {/* 아래 내용이 길어 화면 한가운데가 아니라 위에서 시작한다. 위 여백은 본문 큰 제목과 같은 40 */}
      <Result
        className="px-screen-margin pt-40 pb-32"
        title={
          <>
            청년 미래 적금을
            <br />
            만들었어요
          </>
        }
        description="자동이체를 걸면 매달 잊지 않고 넣을 수 있어요"
      />

      <section aria-label="가입한 내용" className="flex flex-col px-screen-margin">
        <Card variant="weak" className="gap-4">
          {KEY_INFO.map((row) => (
            <ListItem key={row.label} variant="info" emphasis className="px-0" title={row.label} suffix={row.value} />
          ))}
        </Card>
        {/* 예상 금액의 조건은 접지 않고 늘 보인다(docs/UX.md "의사결정과 신뢰") */}
        <p className="pt-12 text-caption font-medium break-keep text-neutral-subtle">
          매달 500,000원씩 넣었을 때 금액이고, 달라질 수 있어요
        </p>

        <Accordion type="single" collapsible className="mt-16">
          <AccordionItem value="details">
            <AccordionTrigger>세부 정보</AccordionTrigger>
            <AccordionContent>
              {ACCOUNT_DETAILS.map((row) => (
                <ListItem key={row.label} variant="info" className="px-0" title={row.label} suffix={row.value} />
              ))}
              <Divider className="my-12" />
              {EXPECTED_DETAILS.map((row) => (
                <ListItem key={row.label} variant="info" className="px-0" title={row.label} suffix={row.value} />
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
      <BottomFixedSpacer />
    </main>

    <BottomFixed>
      <Button variant="secondary">나중에</Button>
      <Button>자동이체 걸기</Button>
    </BottomFixed>
  </>
);
