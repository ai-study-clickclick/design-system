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
import * as v013 from "./v0-13";
import * as v014 from "./v0-14";
import * as v015 from "./v0-15";

// 브리프: briefs/261223-youth-savings-done.md · 화면 성격: 완료 안내
// 버전마다 파일 하나(v0-1.tsx · v0-2.tsx · v0-3.tsx · v0-4.tsx · v0-5.tsx · v0-6.tsx · v0-7.tsx · v0-8.tsx · v0-9.tsx · v0-10.tsx · v0-11.tsx · v0-12.tsx · v0-13.tsx · v0-14.tsx · v0-15.tsx). 위 막대의 "버전"으로 바꿔 비교한다. 버전별 피드백은 evals/261223-1nah.md
const BY = { author: "Claude · 요청 1nah" };

export default function YouthSavingsDoneScreen() {
  return (
    <ScreenFrame
      versions={[
        { name: "v0.1", render: v01.render, ...BY, createdAt: "26.12.23 22:29" },
        { name: "v0.2", render: v02.render, ...BY, createdAt: "26.12.28 22:58" },
        { name: "v0.3", render: v03.render, ...BY, createdAt: "26.12.29 09:48" },
        { name: "v0.4", render: v04.render, ...BY, createdAt: "26.12.29 09:52" },
        { name: "v0.5", render: v05.render, ...BY, createdAt: "26.12.29 09:57" },
        { name: "v0.6", render: v06.render, ...BY, createdAt: "26.12.29 10:20" },
        { name: "v0.7 강조", render: v07.renderEmphasis, ...BY, createdAt: "26.12.29 10:25" },
        { name: "v0.7 기본", render: v07.renderDefault, ...BY, createdAt: "26.12.29 10:25" },
        { name: "v0.8 강조", render: v08.renderEmphasis, ...BY, createdAt: "26.12.29 10:29" },
        { name: "v0.8 기본", render: v08.renderDefault, ...BY, createdAt: "26.12.29 10:29" },
        { name: "v0.9", render: v09.render, ...BY, createdAt: "26.12.29 11:22" },
        { name: "v0.10", render: v010.render, ...BY, createdAt: "26.12.29 13:01" },
        { name: "v0.11", render: v011.render, ...BY, createdAt: "26.12.29 13:16" },
        { name: "v0.12", render: v012.render, ...BY, createdAt: "26.12.29 21:04" },
        { name: "v0.13", render: v013.render, ...BY, createdAt: "26.12.30 13:06" },
        { name: "v0.14", render: v014.render, ...BY, createdAt: "26.12.30 13:26" },
        { name: "v0.15", render: v015.render, ...BY, createdAt: "26.12.30 15:13" },
      ]}
    />
  );
}
