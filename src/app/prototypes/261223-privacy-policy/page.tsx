"use client";

// 브리프: briefs/261223-privacy-policy.md · 화면 성격: 고정 내용
// 버전마다 바꾼 것은 각 버전 파일 맨 위 주석에 있다

import ScreenFrame from "../screen-frame";
import * as v01 from "./v0-1";
import * as v02 from "./v0-2";
import * as v03 from "./v0-3";

const BY = { author: "Claude · 요청 sujinkim77" };

export default function PrivacyPolicyScreen() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", render: v01.render, ...BY, createdAt: "26.12.28 11:41" },
        { name: "v0.2", render: v02.render, ...BY, createdAt: "26.12.28 16:56" },
        { name: "v0.3", render: v03.render, ...BY, createdAt: "26.12.28 17:00" },
      ]}
    />
  );
}
