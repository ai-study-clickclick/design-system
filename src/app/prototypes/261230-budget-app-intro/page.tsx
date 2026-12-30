"use client";

// 브리프: briefs/261230-budget-app-intro.md
// 화면 성격: 시작
// 상황: 여러 단계, 권한
// 상태 장면: 정상(소개 3장, "다음" · 뒤로가기로 넘긴다)

import { useState } from "react";
import { Bell, ChartPie, CreditCard } from "lucide-react";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { TextButton } from "@/components/ui/text-button";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { ImageSlot } from "../image-slot";
import ScreenFrame from "../screen-frame";

// 앱 이름은 지어낸 값이다
const APP_NAME = "차곡 가계부";

const PAGES = [
  {
    title: "카드와 계좌 내역이 저절로 모여요",
    description: "쓸 때마다 직접 적지 않아도 돼요",
    image: "카드와 계좌 내역이 한곳에 모이는 그림",
    icon: <CreditCard aria-hidden />,
  },
  {
    title: "쓴 돈을 종류별로 나눠 보여 줘요",
    description: "식비, 교통비처럼 어디에 많이 썼는지 바로 알 수 있어요",
    image: "쓴 돈을 종류별로 나눈 그림",
    icon: <ChartPie aria-hidden />,
  },
  {
    title: "예산을 넘기 전에 알려 줘요",
    description: "알림을 받을지는 예산을 정할 때 고를 수 있어요",
    image: "예산을 넘기 전에 온 알림 그림",
    icon: <Bell aria-hidden />,
  },
];

export default function BudgetAppIntroScreen() {
  return (
    <ScreenFrame>
      <Intro />
    </ScreenFrame>
  );
}

function Intro() {
  const [index, setIndex] = useState(0);
  const page = PAGES[index];
  const first = index === 0;
  const last = index === PAGES.length - 1;
  // "건너뛰기" · "시작하기"를 누르면 가는 화면(로그인)은 이번에 만들지 않는다
  return (
    <>
      <TopBar
        title={APP_NAME}
        align={first ? "left" : "center"}
        left={first ? undefined : <TopBarBackButton onClick={() => setIndex(index - 1)} />}
        right={last ? undefined : <TextButton className="mx-0">건너뛰기</TextButton>}
      />
      <main className="flex flex-1 flex-col">
        {/* 장이 바뀌면 몇 번째 장인지와 제목을 화면 낭독기가 읽는다 */}
        <div aria-live="polite">
          <p className="px-screen-margin pt-nav-to-large-title text-label-md text-neutral-subtle" aria-label={`${PAGES.length}장 중 ${index + 1}장`}>
            {index + 1}/{PAGES.length}
          </p>
          <BodyTitle title={page.title} description={page.description} className="pt-8" />
        </div>
        <div className="px-screen-margin">
          <ImageSlot label={page.image} icon={page.icon} className="aspect-4/3" />
        </div>
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button onClick={last ? undefined : () => setIndex(index + 1)}>{last ? "시작하기" : "다음"}</Button>
      </BottomFixed>
    </>
  );
}
