import Link from "next/link";
import BranchLine from "../branch-line";
import DocPage from "../doc-page";
import ScreenPreview from "./screen-preview";
import { getScreenTrees, type ScreenTree } from "./screens";

export const metadata = { title: "Prototypes · 딸깍 디자인 시스템" };

export default function PrototypesPage() {
  const trees = getScreenTrees();

  return (
    <DocPage
      href="/prototypes"
      category="Prototypes"
      title="All screens"
      description="최근에 만든 화면이 앞에 있다. 연관 화면(비교 · 지난 화면)은 원래 화면 아래에 붙는다. 팀원의 테스트 화면은 Test links에 링크로 모은다."
      toc={[]}
      wide
    >
      {trees.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-12 gap-y-32 md:gap-x-24 md:gap-y-48 lg:grid-cols-3 xl:grid-cols-4">
          {trees.map((tree) => (
            <li key={tree.screen.name}>
              <ScreenTile {...tree} />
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
function ScreenTile({ screen, related }: ScreenTree) {
  const { name, owner, versions, updatedAt } = screen;

  return (
    <>
      <Link href={`/prototypes/${name}`} className="group block">
        <ScreenPreview name={name} />
        <span className="mt-12 block break-words text-emphasis-md text-neutral">{name}</span>
        <span className="mt-2 block text-body-sm text-neutral-muted">{[owner, versions.at(-1), updatedAt.slice(0, 8)].filter(Boolean).join(" · ")}</span>
      </Link>
      {related.length > 0 && (
        <ul className="mt-4 text-body-sm text-neutral-muted">
          {related.map((s) => (
            <li key={s.name} className="flex gap-6">
              <BranchLine className="mt-6" />
              <Link href={`/prototypes/${s.name}`} className="min-w-0 flex-1 py-4 break-words hover:text-neutral hover:underline">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
