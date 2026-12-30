"use client";

// 비교 페이지 틀(CompareFrame): 같은 주제의 1차 · 2차 첫 시안(v0.1)을 나란히 놓고 눌러 본다
// 폴더 이름은 "<정식 화면 폴더>-compare"다. 메뉴와 목록에서 정식 화면 바로 위에 온다(screens.ts)
// 화면이 아니라 사이트 틀 쪽 도구라 대괄호 값을 쓴다. 각 화면 파일은 고치지 않고 그대로 불러온다
// PC: 본문 안에 두 화면을 실제 크기로 나란히 놓는다. 창이 좁으면 본문만 가로로 민다. 휴대폰(768px 미만): 1차 · 2차 중 고른 화면 하나만 보인다

import Link from "next/link";
import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { TextButton } from "@/components/ui/text-button";
import { FirstVersionOnlyContext } from "./screen-frame";

export type CompareItem = {
  /** 1차 · 2차 */
  round: string;
  /** 누가 쓴 브리프인지 */
  by: string;
  /** 정식 화면이 따로 있으면 그 폴더 이름. "따로 열기"가 보인다 */
  path?: string;
  Screen: React.ComponentType;
};

export default function CompareFrame({ title, items }: { title: string; items: CompareItem[] }) {
  const [round, setRound] = useState(items[0].round);
  const current = items.find((i) => i.round === round) ?? items[0];

  return (
    <div>
      <div className="flex h-56 items-center gap-12 in-data-app-view:hidden md:hidden">
        <SegmentedControl size="sm" aria-label="회차" value={round} onValueChange={setRound} options={items.map((i) => ({ value: i.round, label: i.round }))} />
        <p className="min-w-0 flex-1 truncate text-body-sm text-neutral-muted">{current.by}</p>
        {current.path && (
          <TextButton asChild className="mx-0 -mr-12 shrink-0">
            <Link href={`/prototypes/${current.path}`}>따로 열기</Link>
          </TextButton>
        )}
      </div>

      <div className="md:overflow-x-auto md:pt-32">
        <div className="md:mx-auto md:flex md:w-fit md:gap-32">
          {items.map(({ round: itemRound, by, path, Screen }) => (
            <section
              key={itemRound}
              data-compare={itemRound}
              aria-label={`${title} · ${itemRound}`}
              // 비교 페이지에서는 기기 화면 · 기기 크기 조절을 숨기고 상태 장면 · 만든 사람 · 일시만 남긴다
              className={`md:w-[375px] md:shrink-0 [&_.touch-none]:hidden! [&_[aria-label='기기_화면']]:hidden! [&>div:last-child]:md:pt-12! [&>div:last-child>div:first-child>div:first-child]:md:flex-col [&>div:last-child>div:first-child>div:first-child]:md:items-start! [&>div:last-child>div:first-child>div:last-child]:hidden! ${
                itemRound === round ? "" : "hidden md:block"
              }`}
            >
              <header className="hidden items-end justify-between gap-8 md:flex">
                <div>
                  <h2 className="text-title-sm">{`${title} · ${itemRound}`}</h2>
                  <p className="mt-4 text-body-sm text-neutral-muted">{by}</p>
                </div>
                {path && (
                  <TextButton asChild className="shrink-0">
                    <Link href={`/prototypes/${path}`}>따로 열기</Link>
                  </TextButton>
                )}
              </header>
              {/* 첫 시안(v0.1)끼리만 비교한다. 고친 버전은 "따로 열기"에서 본다 */}
              <FirstVersionOnlyContext.Provider value={true}>
                <Screen />
              </FirstVersionOnlyContext.Provider>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
