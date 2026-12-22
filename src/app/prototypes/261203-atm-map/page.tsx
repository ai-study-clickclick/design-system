"use client";

import { useState } from "react";
import { Map as MapIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { ImageSlot } from "../image-slot";
import ScreenFrame from "../screen-frame";

// 브리프: briefs/261203-atm-map.md · 화면 성격: 기타(지도)
// 상태 장면: 정상 · 기다림 · 실패 · 이용 불가(위치 권한 꺼짐)
const STATES = ["정상", "기다림", "실패", "이용 불가(위치 권한 꺼짐)"] as const;

const ATMS = [
  { name: "딸깍은행 역삼역 1번 출구", distance: "120m", hours: "24시간" },
  { name: "딸깍은행 테헤란로지점", distance: "350m", hours: "오전 7시 ~ 오후 11시" },
  { name: "편의점 ATM 역삼센터점", distance: "480m", hours: "24시간" },
  { name: "딸깍은행 역삼중앙점", distance: "900m", hours: "오전 8시 ~ 오후 10시" },
];

export default function AtmMapScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="가까운 ATM" left={<TopBarBackButton />} />
          {state === "정상" && <Normal />}
          {state === "기다림" && <Loading />}
          {state === "실패" && (
            <StateBody>
              <Result
                tone="critical"
                title="ATM 위치를 불러오지 못했어요"
                description="잠시 후 다시 시도해 주세요"
                action={
                  <Button variant="outline" size="md">
                    다시 시도
                  </Button>
                }
              />
            </StateBody>
          )}
          {state === "이용 불가(위치 권한 꺼짐)" && (
            <StateBody>
              <Result
                tone="neutral"
                title="위치 권한이 꺼져 있어요"
                description={"위치 권한을 켜면 가까운 ATM을 볼 수 있어요.\n설정 > 위치에서 켤 수 있어요."}
                action={
                  <Button variant="outline" size="md">
                    설정 열기
                  </Button>
                }
              />
            </StateBody>
          )}
        </>
      )}
    </ScreenFrame>
  );
}

// 정상: 지도(이미지 자리) → 가까운 ATM 목록(고르기) → 하단 고정 "길 찾기"
function Normal() {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <main className="flex flex-1 flex-col">
        <div className="px-screen-margin pt-8">
          <ImageSlot label="가까운 ATM 지도" icon={<MapIcon aria-hidden />} className="aspect-4/3" />
        </div>
        <h2 className="px-screen-margin pt-24 pb-8 text-title-sm text-neutral">가까운 ATM {ATMS.length}곳</h2>
        <ul>
          {ATMS.map((atm, i) => (
            <li key={atm.name}>
              <ListItem
                title={atm.name}
                description={`${atm.distance} · ${atm.hours}`}
                selected={i === selected}
                onClick={() => setSelected(i)}
              />
            </li>
          ))}
        </ul>
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button>길 찾기</Button>
      </BottomFixed>
    </>
  );
}

// 기다림: 처음 불러올 때 지도 · 목록 자리를 실제와 같은 모양으로 미리 보여 준다(docs/UX.md "로딩")
// 하단 고정 버튼은 그대로 두고, 고를 ATM이 아직 없어 누를 수 없다
function Loading() {
  return (
    <>
      <main className="flex flex-1 flex-col" aria-busy>
        <div className="px-screen-margin pt-8">
          <Skeleton radius="lg" className="aspect-4/3 w-full" />
        </div>
        <div className="px-screen-margin pt-24 pb-8">
          <Skeleton className="h-24 w-1/3" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-6 px-screen-margin py-12">
            <Skeleton className="h-20 w-2/3" />
            <Skeleton className="h-16 w-1/3" />
          </div>
        ))}
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button disabled>길 찾기</Button>
      </BottomFixed>
    </>
  );
}

// 실패 · 이용 불가: 본문 자리 전체를 Result로 바꾼다. 가운데보다 살짝 위(docs/PATTERNS.md "상태 화면 구성")
function StateBody({ children }: { children: React.ReactNode }) {
  return <main className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift-no-button)">{children}</main>;
}
