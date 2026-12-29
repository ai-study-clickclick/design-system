"use client";

import YouthSavingsDone from "../261223-youth-savings-done/page";
import CompareFrame, { type CompareItem } from "../compare-frame";
import AccountOpenDone from "./round-1";

// 1차 시안은 이 비교 페이지에만 있다(round-1.tsx)
const ITEMS: CompareItem[] = [
  { round: "1차", by: "Claude가 쓴 브리프", Screen: AccountOpenDone },
  { round: "2차", by: "직접 답한 브리프", path: "261223-youth-savings-done", Screen: YouthSavingsDone },
];

export default function YouthSavingsComparePage() {
  return <CompareFrame title="계좌 개설 완료" items={ITEMS} />;
}
