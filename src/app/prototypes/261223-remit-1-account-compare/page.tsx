"use client";

import RemitAccount from "../261223-remit-1-account/page";
import CompareFrame, { type CompareItem } from "../compare-frame";
import TransferRecipient from "./round-1";

// 1차 시안은 이 비교 페이지에만 있다(round-1.tsx)
const ITEMS: CompareItem[] = [
  { round: "1차", by: "Claude가 쓴 브리프", Screen: TransferRecipient },
  { round: "2차", by: "직접 답한 브리프", path: "261223-remit-1-account", Screen: RemitAccount },
];

export default function RemitComparePage() {
  return <CompareFrame title="송금 첫 화면" items={ITEMS} />;
}
