"use client";

// 브리프: briefs/261223-youth-savings-done.md · 화면 성격: 완료 안내
// v0.5: 사람 피드백 4차 반영(evals/261223-1nah.md "#8 2회차"). 회색 카드에서 예상 금액만 구분선 아래에 크게, 조건은 점 목록으로 둔다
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
];
const EXPECTED_TOTAL = "20,467,500원";

const ACCOUNT_DETAILS = [
  { label: "계좌번호", value: "딸깍은행 123-456-789012" },
  { label: "한 달에 넣을 수 있는 돈", value: "최대 500,000원" },
];
const EXPECTED_DETAILS = [
  { label: "넣은 돈", value: "18,000,000원" },
  { label: "이자", value: "+1,387,500원" },
  { label: "정부 기여금 (넣은 돈의 6%)", value: "+1,080,000원" },
];

// 카드 안 줄 사이는 12(사람 피드백). List item info의 줄 높이 40은 글자 사이가 20이라 좁은 카드 안에서 벌어져 보여 이 화면에서만 뺀다
function InfoRows({ rows }: { rows: { label: string; value: string }[] }) {
  return rows.map((row) => <ListItem key={row.label} variant="info" className="min-h-0 px-0 py-0" title={row.label} suffix={row.value} />);
}

// 구분선 위아래는 16(DESIGN.md "Layout"). 줄 사이 12에 위아래 4를 더한다
const RowDivider = () => <Divider className="my-4" />;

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

      <section aria-label="가입한 내용" className="flex flex-col gap-12 px-screen-margin">
        <Card variant="weak" className="gap-12">
          <InfoRows rows={KEY_INFO} />
          <RowDivider />
          <ListItem variant="info" emphasis className="min-h-0 px-0 py-0" title="예상 금액" suffix={EXPECTED_TOTAL} />
          {/* 예상 금액의 조건은 접지 않고 늘 보인다(docs/UX.md "의사결정과 신뢰") */}
          <ul className="flex list-disc flex-col gap-4 pl-16 text-caption font-medium break-keep text-neutral-muted">
            <li>매달 500,000원씩 넣었을 때 금액이에요</li>
            <li>실제 금액은 달라질 수 있어요</li>
          </ul>
        </Card>

        {/* 위아래 여백은 Accordion 제목 · 내용의 16을 쓴다. 모서리는 바로 위 회색 카드와 같은 radius.md, 테두리는 안쪽 구분선과 같은 stroke.neutral-muted */}
        <Card className="gap-0 rounded-md border-neutral-muted py-0">
          <Accordion type="single" collapsible>
            <AccordionItem value="details">
              <AccordionTrigger className="text-emphasis-md">세부 정보</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-12">
                <InfoRows rows={ACCOUNT_DETAILS} />
                <RowDivider />
                <InfoRows rows={EXPECTED_DETAILS} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Card>
      </section>
      <BottomFixedSpacer />
    </main>

    <BottomFixed>
      <Button variant="secondary">나중에</Button>
      <Button>자동이체 걸기</Button>
    </BottomFixed>
  </>
);
