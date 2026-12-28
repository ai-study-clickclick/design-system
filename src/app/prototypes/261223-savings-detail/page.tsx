"use client";

// 브리프: briefs/261223-savings-detail.md · 화면 성격: 상세
// 버전마다 바꾼 것은 각 버전 파일 맨 위 주석에 있다

import ScreenFrame from "../screen-frame";
import * as v01 from "./v0-1";
import * as v02 from "./v0-2";

const BY = { author: "Claude · 요청 sujinkim77" };

export default function SavingsDetailScreen() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", states: v01.STATES, render: v01.render, ...BY, createdAt: "26.12.24 11:33" },
        { name: "v0.2", states: v02.STATES, render: v02.render, ...BY, createdAt: "26.12.28 09:05" },
      ]}
    />
  );
}
