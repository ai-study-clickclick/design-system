"use client";

// 시안 비교판: /generate-screen 테스트 #13(송금 첫 화면) · #8(계좌 개설 완료)의 1차 · 2차를 나란히 놓고 눌러 본다
// 화면이 아니라 사이트 틀 쪽 도구라 대괄호 값을 쓴다. 각 화면 파일은 고치지 않고 그대로 불러온다
// PC: 네 화면을 한 줄로 놓고 창 폭에 맞춰 줄인다. 휴대폰(768px 미만): 위에서 고른 화면 하나만 보인다

import Link from "next/link";
import { useEffect, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { compareScreens } from "../../site-nav";
import AccountOpenDone from "../261223-account-open-done/page";
import RemitAccount from "../261223-remit-1-account/page";
import TransferRecipient from "../261223-transfer-1-recipient/page";
import YouthSavingsDone from "../261223-youth-savings-done/page";

// 순서는 compareScreens와 같게 둔다. 제목은 거기서 가져온다
const ITEMS = [
  { key: "remit-1", short: "송금 1차", by: "Claude가 쓴 브리프", path: "261223-transfer-1-recipient", Screen: TransferRecipient },
  { key: "remit-2", short: "송금 2차", by: "직접 답한 브리프", path: "261223-remit-1-account", Screen: RemitAccount },
  { key: "account-1", short: "계좌 1차", by: "Claude가 쓴 브리프", path: "261223-account-open-done", Screen: AccountOpenDone },
  { key: "account-2", short: "계좌 2차", by: "직접 답한 브리프", path: "261223-youth-savings-done", Screen: YouthSavingsDone },
];

const titleOf = (path: string) => compareScreens.find((s) => s.name === path)?.title ?? path;

// 화면 375 × 4 + 사이 32 × 3 + 양옆 24 × 2
const BOARD_WIDTH = 1644;
const MIN_ZOOM = 0.6;

export default function ComparePage() {
  const [picked, setPicked] = useState(ITEMS[0].key);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const fit = () => {
      const width = document.documentElement.clientWidth;
      setZoom(width < 768 ? 1 : Math.min(1, Math.max(MIN_ZOOM, width / BOARD_WIDTH)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <div className="bg-layer-default md:fixed md:inset-x-0 md:top-56 md:bottom-0 md:z-10 md:overflow-auto">
      <SegmentedControl
        size="sm"
        aria-label="볼 시안"
        className="my-12 md:hidden"
        value={picked}
        onValueChange={setPicked}
        options={ITEMS.map((item) => ({ value: item.key, label: item.short }))}
      />

      <div className="md:mx-auto md:flex md:w-[1644px] md:gap-32 md:px-24 md:pt-24" style={{ zoom }}>
        {ITEMS.map(({ key, by, path, Screen }) => (
          <section
            key={key}
            data-compare={key}
            aria-label={titleOf(path)}
            // 비교판에서는 기기 화면 · 기기 크기 조절을 숨기고 상태 장면 · 만든 사람 · 일시만 남긴다. 상태 장면이 없는 화면도 막대 높이를 맞춘다
            className={`md:block md:w-[375px] md:shrink-0 [&_.touch-none]:hidden! [&_[aria-label='기기_화면']]:hidden! [&>div:last-child]:md:pt-12! [&>div:last-child>div:first-child]:md:min-h-[90px] [&>div:last-child>div:first-child>div:first-child]:md:flex-col [&>div:last-child>div:first-child>div:first-child]:md:items-start! [&>div:last-child>div:first-child>div:last-child]:hidden! ${
              key === picked ? "" : "hidden"
            }`}
          >
            <header className="flex items-end justify-between gap-8">
              <div>
                <h2 className="text-title-sm">{titleOf(path)}</h2>
                <p className="mt-4 text-body-sm text-neutral-muted">{by}</p>
              </div>
              <Link href={`/prototypes/${path}`} className="text-label-md text-neutral-muted underline">
                따로 열기
              </Link>
            </header>
            <Screen />
          </section>
        ))}
      </div>
    </div>
  );
}
