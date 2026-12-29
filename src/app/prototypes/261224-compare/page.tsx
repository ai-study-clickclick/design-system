"use client";

// 시안 비교판: /generate-screen 테스트 #13(송금 첫 화면) · #8(계좌 개설 완료)의 1차 · 2차를 나란히 놓고 눌러 본다
// 화면이 아니라 사이트 틀 쪽 도구라 대괄호 값을 쓴다. 각 화면 파일은 고치지 않고 그대로 불러온다
// 위에서 주제를 고르면 그 주제의 1차 · 2차만 보인다. 주소로도 연다(?topic=remit · ?topic=account)
// PC: 위 메뉴 · 왼쪽 메뉴를 그대로 두고 본문 안에 두 화면을 실제 크기로 나란히 놓는다. 창이 좁으면 본문만 가로로 민다. 휴대폰(768px 미만): 1차 · 2차 중 고른 화면 하나만 보인다

import Link from "next/link";
import { useEffect, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import AccountOpenDone from "../261223-account-open-done/page";
import RemitAccount from "../261223-remit-1-account/page";
import TransferRecipient from "../261223-transfer-1-recipient/page";
import YouthSavingsDone from "../261223-youth-savings-done/page";
import { FirstVersionOnlyContext } from "../screen-frame";

const TOPICS = [
  { value: "remit", label: "송금 첫 화면" },
  { value: "account", label: "계좌 개설 완료" },
];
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
    <div>
      <div className="flex flex-wrap gap-8 py-12 md:justify-center md:pt-32 md:pb-0">
        <SegmentedControl size="sm" aria-label="주제" value={topic} onValueChange={changeTopic} options={TOPICS} />
        <SegmentedControl size="sm" aria-label="회차" className="md:hidden" value={round} onValueChange={setRound} options={ROUNDS} />
      </div>

      {/* 고르지 않은 주제도 숨기기만 해서, 주제를 바꿨다 돌아와도 입력한 내용이 남는다 */}
      <div className="md:overflow-x-auto md:pt-24">
        <div className="md:mx-auto md:flex md:w-fit md:gap-32">
          {ITEMS.map(({ topic: itemTopic, round: itemRound, title, by, path, Screen }) => (
            <section
              key={path}
              data-compare={path}
              aria-label={title}
              // 비교판에서는 기기 화면 · 기기 크기 조절을 숨기고 상태 장면 · 만든 사람 · 일시만 남긴다.
              className={`md:w-[375px] md:shrink-0 [&_.touch-none]:hidden! [&_[aria-label='기기_화면']]:hidden! [&>div:last-child]:md:pt-12! [&>div:last-child>div:first-child>div:first-child]:md:flex-col [&>div:last-child>div:first-child>div:first-child]:md:items-start! [&>div:last-child>div:first-child>div:last-child]:hidden! ${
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
              {/* 비교판은 첫 시안(v0.1)끼리만 비교한다. 고친 버전은 "따로 열기"에서 본다 */}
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
