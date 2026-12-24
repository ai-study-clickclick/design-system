"use client";

// 브리프: briefs/261223-youth-savings-done.md · 화면 성격: 완료 안내
// 상태 장면: 정상(완료 안내 화면은 기다림 · 실패 장면을 두지 않는다)

import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import ScreenFrame from "../screen-frame";

// 예시 값. 계좌번호는 지어낸 값이다
const JOINED = [
  { label: "계좌번호", value: "딸깍은행 123-456-789012" },
  { label: "만기일", value: "2029년 12월 23일" },
  { label: "한 달에 넣을 수 있는 돈", value: "최대 500,000원" },
  { label: "금리", value: "연 5%" },
  { label: "정부 기여금", value: "넣은 돈의 6%" },
];

// 매달 500,000원씩 36번: 이자는 단리(500,000 × 5% ÷ 12 × 666), 기여금에 붙는 이자는 뺐다
const EXPECTED = [
  { label: "넣은 돈", value: "18,000,000원" },
  { label: "이자", value: "+1,387,500원" },
  { label: "정부 기여금", value: "+1,080,000원" },
];
const EXPECTED_TOTAL = "20,467,500원";

export default function YouthSavingsDoneScreen() {
  return (
    <ScreenFrame
      versions={[
        {
          name: "v0.1",
          author: "Claude · 요청 1nah",
          createdAt: "26.12.23 22:29",
          render: () => (
            <>
              <TopBar left={<TopBarCloseButton />} />
              <main className="flex flex-1 flex-col">
                <BodyTitle
                  variant="page"
                  title={"청년 미래 적금을\n만들었어요"}
                  description="자동이체를 걸면 매달 잊지 않고 넣을 수 있어요"
                />

                <section aria-label="가입한 내용" className="flex flex-col">
                  {JOINED.map((row) => (
                    <ListItem key={row.label} variant="info" title={row.label} suffix={row.value} />
                  ))}
                </section>

                <Divider variant="thick" className="my-32" />

                {/* 계산에 들어가는 값 → 구분선 → 합계 */}
                <section aria-labelledby="expected-amount" className="flex flex-col">
                  <BodyTitle variant="section" title="만기에 받을 예상 금액" id="expected-amount" />
                  {EXPECTED.map((row) => (
                    <ListItem key={row.label} variant="info" title={row.label} suffix={row.value} />
                  ))}
                  <Divider className="mx-screen-margin my-16 w-auto" />
                  <ListItem variant="info" emphasis title="예상 금액" suffix={EXPECTED_TOTAL} />
                  <p className="px-screen-margin pt-12 text-caption font-medium break-keep text-neutral-subtle">
                    매달 500,000원씩 넣었을 때예요. 실제 금액은 달라질 수 있어요.
                  </p>
                </section>
                <BottomFixedSpacer />
              </main>

              <BottomFixed>
                <Button variant="secondary">나중에 하기</Button>
                <Button>자동이체 걸기</Button>
              </BottomFixed>
            </>
          ),
        },
      ]}
    />
  );
}
