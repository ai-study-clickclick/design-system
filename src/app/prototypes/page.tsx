import Link from "next/link";
import DocPage from "../doc-page";
import ScreenPreview from "./screen-preview";
import { getScreenTrees, type ScreenInfo } from "./screens";

export const metadata = { title: "Prototypes · 딸깍 디자인 시스템" };

export default function PrototypesPage() {
  // 연관 화면도 카드 하나로 똑같이 늘어놓는다. 순서는 왼쪽 메뉴와 같고, 연관 표시(ㄴ)는 왼쪽 메뉴에서만 한다
  const screens = getScreenTrees().flatMap(({ screen, related }) => [screen, ...related]);

  return (
    <DocPage
      href="/prototypes"
      category="Prototypes"
      title="All screens"
      description="지금까지 만든 화면을 모아 본다."
      toc={[]}
      wide
    >
      {screens.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-12 gap-y-32 md:gap-x-24 md:gap-y-40 lg:grid-cols-3 xl:grid-cols-4">
          {screens.map((screen) => (
            <li key={screen.name}>
              <ScreenTile {...screen} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-md bg-neutral-muted p-20 text-body-md text-neutral-muted">
          아직 만든 화면이 없다. 화면을 만들면 여기와 왼쪽 메뉴에 나온다.
        </p>
      )}
    </DocPage>
  );
}

// 화면 하나: 화면 그림이 주인이고, 아래에는 이름과 한 줄 정보만 둔다. 걸린 시간 · 기록 같은 테스트 정보는 Test links에서 본다
function ScreenTile({ name, owner, versions, updatedAt }: ScreenInfo) {
  return (
    <Link href={`/prototypes/${name}`} className="group block">
      <ScreenPreview name={name} />
      <span className="mt-12 block break-words text-emphasis-md text-neutral">{name}</span>
      <span className="mt-2 block text-body-sm text-neutral-muted">{[owner, versions.at(-1), updatedAt.slice(0, 8)].filter(Boolean).join(" · ")}</span>
    </Link>
  );
}
