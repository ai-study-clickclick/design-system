"use client";

// 브리프: briefs/261223-youth-savings-done.md · 화면 성격: 완료 안내
// v0.8: 사람 피드백 7차 반영(BulletInfo를 회색 카드 밖 아래로, 설명 "등록하면". 기본 · 강조 두 시안)(evals/261223-1nah.md "#8 2회차"). 회색 카드 하나에 계좌번호 · 만기일 · 금리 · 예상 금액만 두고, 세부 정보는 뺀다
// 상태 장면: 정상(완료 안내 화면은 기다림 · 실패 장면을 두지 않는다)

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { TopBar, TopBarCloseButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { BulletInfo, type BulletInfoItem } from "./bullet-info";

// 예시 값. 계좌번호는 지어낸 값이다
// 예상 금액은 매달 500,000원씩 36번 넣었을 때다. 이자는 단리(500,000 × 5% ÷ 12 × 666), 기여금에 붙는 이자는 뺐다
const EXPECTED_TOTAL = "20,467,500원";

// 카드 안 줄 사이는 12(사람 피드백). List item info의 줄 높이 40은 글자 사이가 20이라 좁은 카드 안에서 벌어져 보여 이 화면에서만 뺀다
const ROW = "min-h-0 px-0 py-0";

const screen = (tone: BulletInfoItem["tone"]) => (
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
        description="자동이체를 등록하면 매달 잊지 않고 넣을 수 있어요"
      />

      <section aria-label="가입한 내용" className="flex flex-col gap-12 px-screen-margin">
        {/* 라운드 16: 화면의 주인 정보를 담는 회색 카드라 기본 Card와 같게 한다(사람 피드백). 공용 weak는 12 */}
        <Card variant="weak" className="gap-12 rounded-lg">
          <ListItem variant="info" className={ROW} title="계좌번호" suffix="123-456-789012" />
          <ListItem variant="info" className={ROW} title="만기일" suffix="2029년 12월 23일" />
          {/* 글자에 쓰는 브랜드 색은 fg.brand-contrast다(DESIGN.md "Colors") */}
          <ListItem variant="info" className={ROW} title="금리" suffix={<span className="font-bold text-brand-contrast">연 5%</span>} />
          {/* 구분선 위아래는 16(DESIGN.md "Layout"). 줄 사이 12에 위아래 4를 더한다 */}
          <Divider className="my-4" />
          {/* 이름만 굵기를 한 단계 낮춘다(700 → 600, 사람 피드백). 공용 합계 줄은 700 */}
          <ListItem variant="info" emphasis className={ROW} title={<span className="font-semibold">예상 금액</span>} suffix={EXPECTED_TOTAL} />
        </Card>
        {/* 예상 금액의 조건은 접지 않고 늘 보인다(docs/UX.md "의사결정과 신뢰") */}
        <BulletInfo items={[{ text: "매달 500,000원씩 넣었을 때 금액이에요", tone }]} />
      </section>
      <BottomFixedSpacer />
    </main>

    <BottomFixed>
      <Button variant="secondary">나중에</Button>
      <Button>자동이체 등록</Button>
    </BottomFixed>
  </>
);

export const renderDefault = () => screen("default");
export const renderEmphasis = () => screen("emphasis");
