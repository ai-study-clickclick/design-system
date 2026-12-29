"use client";

import ScreenFrame from "../screen-frame";
import * as v01 from "./v0-1";

// 블릿 인포(BulletInfo) 스타일 견본. 정해지면 공용 컴포넌트로 옮긴다. 피드백은 evals/261223-1nah.md "제안"
const BY = { author: "Claude · 요청 1nah" };

export default function BulletInfoSample() {
  return <ScreenFrame versions={[{ name: "v0.1", render: v01.render, ...BY, createdAt: "26.12.29 10:58" }]} />;
}
