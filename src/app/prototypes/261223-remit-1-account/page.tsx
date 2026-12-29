"use client";

import ScreenFrame from "../screen-frame";
import * as v01 from "./v0-1";
import * as v02 from "./v0-2";
import * as v03 from "./v0-3";
import * as v04 from "./v0-4";
import * as v05 from "./v0-5";
import * as v06 from "./v0-6";
import * as v07 from "./v0-7";
import * as v08 from "./v0-8";
import * as v09 from "./v0-9";

// 브리프: briefs/261223-remit-1-account.md · 화면 성격: 입력(여러 단계 흐름의 1단계)
// 버전마다 파일 하나(v0-1.tsx · v0-2.tsx · v0-3.tsx · v0-4.tsx · v0-5.tsx · v0-6.tsx · v0-7.tsx · v0-8.tsx · v0-9.tsx). 위 막대의 "버전"으로 바꿔 비교한다. 버전별 피드백은 evals/261223-1nah.md
const BY = { author: "Claude · 요청 1nah" };

export default function RemitAccountScreen() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", states: v01.STATES, render: v01.render, ...BY, createdAt: "26.12.23 23:19" },
        { name: "v0.2", states: v02.STATES, render: v02.render, ...BY, createdAt: "26.12.28 20:22" },
        // v0.3은 은행 시트만 다른 두 시안이다
        { name: "v0.3 2열", states: v03.STATES, render: v03.renderSide, ...BY, createdAt: "26.12.28 20:45" },
        { name: "v0.3 3열", states: v03.STATES, render: v03.renderTop, ...BY, createdAt: "26.12.28 20:45" },
        { name: "v0.4", states: v04.STATES, render: v04.render, ...BY, createdAt: "26.12.28 21:56" },
        { name: "v0.5", states: v05.STATES, render: v05.render, ...BY, createdAt: "26.12.28 22:17" },
        { name: "v0.6", states: v06.STATES, render: v06.render, ...BY, createdAt: "26.12.29 13:30" },
        { name: "v0.7", states: v07.STATES, render: v07.render, ...BY, createdAt: "26.12.29 13:58" },
        { name: "v0.8", states: v08.STATES, render: v08.render, ...BY, createdAt: "26.12.29 14:04" },
        { name: "v0.9", states: v09.STATES, render: v09.render, ...BY, createdAt: "26.12.29 21:04" },
      ]}
    />
  );
}
