"use client";

import ScreenFrame from "../screen-frame";
import * as v01 from "./v0-1";
import * as v02 from "./v0-2";
import * as v03 from "./v0-3";
import * as v04 from "./v0-4";

// 블릿 인포(BulletInfo) 스타일 견본. 정해지면 공용 컴포넌트로 옮긴다. 피드백은 evals/261223-1nah.md "제안"
const BY = { author: "Claude · 요청 1nah" };

export default function BulletInfoSample() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", render: v01.render, ...BY, createdAt: "26.12.29 10:58" },
        { name: "v0.2", render: v02.render, ...BY, createdAt: "26.12.29 11:03" },
        { name: "v0.3", render: v03.render, ...BY, createdAt: "26.12.29 11:11" },
        { name: "v0.4", render: v04.render, ...BY, createdAt: "26.12.29 11:18" },
      ]}
    />
  );
}
