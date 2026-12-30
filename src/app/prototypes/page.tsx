import Link from "next/link";
import { CornerDownRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TextButton } from "@/components/ui/text-button";
import DocPage, { Section } from "../doc-page";
import { getScreenTrees, type ScreenInfo, type ScreenTree } from "./screens";

export const metadata = { title: "Prototypes · 딸깍 디자인 시스템" };

export default function PrototypesPage() {
  const { tests, screens } = getScreenTrees();

  return (
    <DocPage
      href="/prototypes"
      category="Prototypes"
      title="All screens"
      description="최근에 만든 화면이 위에 있다. 연관 화면(비교 · 지난 화면)은 원래 화면 아래에 붙는다."
      toc={[]}
      wide
    >
      {tests.length + screens.length === 0 && (
        <p className="rounded-md bg-neutral-muted p-20 text-body-md text-neutral-muted">
          아직 만든 화면이 없다. 화면을 만들면 여기와 왼쪽 메뉴에 나온다.
        </p>
      )}
      {tests.length > 0 && (
        <Section id="tests" title="Tests" description="화면 만들기 스킬을 시험하며 만든 화면이다.">
          <ScreenTable trees={tests} />
        </Section>
      )}
      {screens.length > 0 && (
        <Section id="screens" title="Screens">
          <ScreenTable trees={screens} />
        </Section>
      )}
    </DocPage>
  );
}

// 카드 테이블(임시): 표가 디자인 시스템에 없어 사이트에서만 Card 안에 그린다. PC는 칸을 맞춘 표, 휴대폰은 같은 정보를 이름 아래 한두 줄로 보인다
const COLUMNS = "lg:grid lg:grid-cols-[minmax(0,1fr)_56px_112px_112px_80px_32px] lg:items-center lg:gap-16";

function ScreenTable({ trees }: { trees: ScreenTree[] }) {
  return (
    <Card className="gap-0 overflow-hidden p-0">
      <div className={`hidden border-b border-neutral-weak bg-neutral-muted px-16 py-10 text-label-sm text-neutral-muted ${COLUMNS}`}>
        <span>화면</span>
        <span>만든 사람</span>
        <span>버전</span>
        <span>피드백 · 시간</span>
        <span>마지막 수정</span>
        <span>기록</span>
      </div>
      <ul className="divide-y divide-neutral-weak">
        {trees.map(({ screen, related }) => (
          <li key={screen.name} className="py-8">
            <Row screen={screen} />
            {related.map((s) => (
              <Row key={s.name} screen={s} branch />
            ))}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Row({ screen, branch }: { screen: ScreenInfo; branch?: boolean }) {
  const { name, title, kind, owner, versions, updatedAt, result } = screen;
  const latest = versions.at(-1);
  const effort = [result?.feedback && `${result.feedback}번`, result?.minutes && `${result.minutes}분`].filter(Boolean).join(" · ");
  const date = updatedAt.slice(0, 8);

  return (
    <div className={`relative px-16 py-8 hover:bg-transparent-pressed ${COLUMNS}`}>
      <div className="flex min-w-0 items-center gap-12">
        {branch && <CornerDownRight size={18} aria-hidden className="ml-8 shrink-0 text-neutral-subtle" />}
        <Thumbnail name={name} small={branch} />
        <div className="min-w-0 flex-1 pr-32 lg:pr-0">
          {/* 줄 전체가 링크다. 기록 링크만 그 위에 따로 둔다 */}
          <Link href={`/prototypes/${name}`} className={`block break-words text-neutral after:absolute after:inset-0 ${branch ? "text-body-md" : "text-label-base"}`}>
            {name}
          </Link>
          <p className="mt-4 flex flex-wrap items-center gap-6 text-body-sm text-neutral-muted">
            {result && <Badge>{`시나리오 ${result.scenario}`}</Badge>}
            {[title, kind].filter(Boolean).join(" · ")}
          </p>
          <p className="mt-4 text-body-sm text-neutral-muted lg:hidden">{[owner, latest, effort, date].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
      <Cell>{owner}</Cell>
      <Cell>{latest && `${latest}${versions.length > 1 ? ` · ${versions.length}개` : ""}`}</Cell>
      <Cell>{effort}</Cell>
      <Cell>{date}</Cell>
      {result ? (
        // 줄 전체 링크 위에 올려 따로 눌리게 한다
        <TextButton asChild size="sm" className="absolute top-16 right-16 z-10 mx-0 -mr-12 lg:relative lg:inset-auto lg:-mx-12">
          <Link href={`/prototypes/records/${result.record}`} aria-label={`${name} 테스트 기록`}>
            기록
          </Link>
        </TextButton>
      ) : (
        <Cell />
      )}
    </div>
  );
}

function Cell({ children }: { children?: React.ReactNode }) {
  return <span className="hidden text-body-sm text-neutral-muted lg:block">{children || "—"}</span>;
}

// 미리보기 그림: 실제 화면을 기준 폭 375로 띄워 줄여 보인다. 그림 파일을 따로 만들지 않아 화면을 고치면 함께 바뀐다
// 휴대폰에서는 화면을 여러 개 띄우면 느려져서 숨긴다(숨긴 iframe은 불러오지 않는다)
function Thumbnail({ name, small }: { name: string; small?: boolean }) {
  return (
    <div
      aria-hidden
      className={`relative hidden shrink-0 overflow-hidden rounded-sm border border-neutral-weak bg-layer-default md:block ${small ? "h-[72px] w-[54px]" : "h-[120px] w-[90px]"}`}
    >
      <iframe
        src={`/prototypes/${name}?app=1`}
        title=""
        loading="lazy"
        tabIndex={-1}
        inert
        className="pointer-events-none absolute top-0 left-0 h-[500px] w-[375px] origin-top-left border-0"
        style={{ transform: `scale(${small ? 54 / 375 : 90 / 375})` }}
      />
    </div>
  );
}
