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
import * as v010 from "./v0-10";

// 브리프: briefs/261218-transfer-confirm.md · 화면 성격: 확인
// 버전마다 파일 하나(v0-1.tsx · v0-2.tsx · v0-3.tsx · v0-4.tsx · v0-5.tsx · v0-6.tsx · v0-7.tsx · v0-8.tsx · v0-9.tsx · v0-10.tsx). 위 막대의 "버전"으로 바꿔 비교한다
// 만든 사람: Claude가 /generate-screen 평가로 만들고, 화면 주인(브리프 owner)이 요청함. 만든 일시는 버전 파일을 처음 커밋한 시각(한국 시간)
const BY = { author: "Claude · 요청 sujinkim77" };

export default function TransferConfirmScreen() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", states: v01.STATES, render: v01.render, ...BY, createdAt: "26.12.18 11:29" },
        { name: "v0.2", states: v02.STATES, render: v02.render, ...BY, createdAt: "26.12.18 14:03" },
        { name: "v0.3", states: v03.STATES, render: v03.render, ...BY, createdAt: "26.12.18 14:50" },
        { name: "v0.4", states: v04.STATES, render: v04.render, ...BY, createdAt: "26.12.18 15:02" },
        { name: "v0.5", states: v05.STATES, render: v05.render, ...BY, createdAt: "26.12.18 15:06" },
        { name: "v0.6", states: v06.STATES, render: v06.render, ...BY, createdAt: "26.12.18 15:07" },
        { name: "v0.7", states: v07.STATES, render: v07.render, ...BY, createdAt: "26.12.18 15:08" },
        { name: "v0.8", states: v08.STATES, render: v08.render, ...BY, createdAt: "26.12.18 15:11" },
        { name: "v0.9", states: v09.STATES, render: v09.render, ...BY, createdAt: "26.12.18 17:55" },
        { name: "v0.10", states: v010.STATES, render: v010.render, ...BY, createdAt: "26.12.18 17:58" },
      ]}
    />
  );
}
