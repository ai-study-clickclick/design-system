"use client";

// 시안 비교판: /generate-screen 테스트 #13(송금 첫 화면) · #8(계좌 개설 완료)의 1차 · 2차를 나란히 놓고 눌러 본다
// 화면이 아니라 사이트 틀 쪽 도구라 대괄호 값을 쓴다. 각 화면 파일은 고치지 않고 그대로 불러온다
// 위에서 주제를 고르면 그 주제의 1차 · 2차만 보인다. 주소로도 연다(?topic=remit · ?topic=account)
// PC: 두 화면을 실제 크기로 나란히 놓는다. 휴대폰(768px 미만): 1차 · 2차 중 고른 화면 하나만 보인다

import Link from "next/link";
import { useEffect, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import AccountOpenDone from "../261223-account-open-done/page";
import RemitAccount from "../261223-remit-1-account/page";
import TransferRecipient from "../261223-transfer-1-recipient/page";
import YouthSavingsDone from "../261223-youth-savings-done/page";

const TOPICS = [
  { value: "remit", label: "송금 첫 화면" },
  { value: "account", label: "계좌 개설 완료" },
];
// 위 막대 높이. 버전 고르기가 있는 화면은 세 줄이라 높다. 같은 주제끼리 화면 시작 위치를 맞춘다
const BAR_HEIGHT: Record<string, string> = { remit: "122px", account: "90px" };
const ROUNDS = [
  { value: "1", label: "1차" },
  { value: "2", label: "2차" },
];

const ITEMS = [
  { topic: "remit", round: "1", title: "송금 첫 화면 · 1차", by: "Claude가 쓴 브리프", path: "261223-transfer-1-recipient", Screen: TransferRecipient },
  { topic: "remit", round: "2", title: "송금 첫 화면 · 2차", by: "직접 답한 브리프", path: "261223-remit-1-account", Screen: RemitAccount },
  { topic: "account", round: "1", title: "계좌 개설 완료 · 1차", by: "Claude가 쓴 브리프", path: "261223-account-open-done", Screen: AccountOpenDone },
  { topic: "account", round: "2", title: "계좌 개설 완료 · 2차", by: "직접 답한 브리프", path: "261223-youth-savings-done", Screen: YouthSavingsDone },
];

export default function ComparePage() {
  const [topic, setTopic] = useState(TOPICS[0].value);
  const [round, setRound] = useState(ROUNDS[0].value);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("topic");
    if (TOPICS.some((t) => t.value === fromUrl)) setTopic(fromUrl!);
  }, []);

  const changeTopic = (next: string) => {
    setTopic(next);
    window.history.replaceState(null, "", `?topic=${next}`);
  };

  return (
    <div className="bg-layer-default md:fixed md:inset-x-0 md:top-56 md:bottom-0 md:z-10 md:overflow-auto">
      <div className="flex flex-wrap gap-8 py-12 md:justify-center md:pt-24 md:pb-0">
        <SegmentedControl size="sm" aria-label="주제" value={topic} onValueChange={changeTopic} options={TOPICS} />
        <SegmentedControl size="sm" aria-label="회차" className="md:hidden" value={round} onValueChange={setRound} options={ROUNDS} />
      </div>

      {/* 고르지 않은 주제도 숨기기만 해서, 주제를 바꿨다 돌아와도 입력한 내용이 남는다 */}
      <div className="md:mx-auto md:flex md:w-fit md:gap-32 md:px-24 md:pt-24">
        {ITEMS.map(({ topic: itemTopic, round: itemRound, title, by, path, Screen }) => (
          <section
            key={path}
            data-compare={path}
            style={{ "--bar-height": BAR_HEIGHT[itemTopic] } as React.CSSProperties}
            aria-label={title}
            // 비교판에서는 기기 화면 · 기기 크기 조절을 숨기고 상태 장면 · 만든 사람 · 일시만 남긴다. 상태 장면이 없는 화면도 막대 높이를 맞춘다
            className={`md:w-[375px] md:shrink-0 [&_.touch-none]:hidden! [&_[aria-label='기기_화면']]:hidden! [&>div:last-child]:md:pt-12! [&>div:last-child>div:first-child]:md:min-h-(--bar-height) [&>div:last-child>div:first-child>div:first-child]:md:flex-col [&>div:last-child>div:first-child>div:first-child]:md:items-start! [&>div:last-child>div:first-child>div:last-child]:hidden! ${
              itemTopic !== topic ? "hidden" : itemRound === round ? "" : "hidden md:block"
            }`}
          >
            <header className="flex items-end justify-between gap-8">
              <div>
                <h2 className="text-title-sm">{title}</h2>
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
