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
import * as v011 from "./v0-11";
import * as v012 from "./v0-12";

// 브리프: briefs/261204-savings-cancel.md · 화면 성격: 입력
// 버전마다 파일 하나(v0-1.tsx · v0-2.tsx · v0-3.tsx). 위 막대의 "버전"으로 바꿔 비교한다
// 만든 사람: Claude가 /generate-screen 평가로 만들고, 화면 주인(브리프 owner)이 요청함. 만든 일시는 버전 파일을 처음 커밋한 시각(한국 시간)
const BY = { author: "Claude · 요청 1nah" };

export default function SavingsCancelScreen() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", states: v01.STATES, render: v01.render, ...BY, createdAt: "26.12.04 11:26" },
        { name: "v0.2", states: v02.STATES, render: v02.render, ...BY, createdAt: "26.12.04 11:46" },
        { name: "v0.3", states: v03.STATES, render: v03.render, ...BY, createdAt: "26.12.04 14:12" },
        { name: "v0.4", states: v04.STATES, render: v04.render, ...BY, createdAt: "26.12.04 14:15" },
        { name: "v0.5", states: v05.STATES, render: v05.render, ...BY, createdAt: "26.12.04 14:17" },
        { name: "v0.6", states: v06.STATES, render: v06.render, ...BY, createdAt: "26.12.04 14:23" },
        { name: "v0.7", states: v07.STATES, render: v07.render, ...BY, createdAt: "26.12.04 14:41" },
        { name: "v0.8", states: v08.STATES, render: v08.render, ...BY, createdAt: "26.12.04 14:44" },
        { name: "v0.9", states: v09.STATES, render: v09.render, ...BY, createdAt: "26.12.04 14:46" },
        { name: "v0.10", states: v010.STATES, render: v010.render, ...BY, createdAt: "26.12.04 14:46" },
        { name: "v0.11", states: v011.STATES, render: v011.render, ...BY, createdAt: "26.12.04 14:47" },
        { name: "v0.12", states: v012.STATES, render: v012.render, ...BY, createdAt: "26.12.04 14:50" },
      ]}
    />
  );
}
