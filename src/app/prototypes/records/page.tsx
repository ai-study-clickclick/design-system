import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TextButton } from "@/components/ui/text-button";
import DocPage from "../../doc-page";
import { getTestLinks, type TestLink } from "../screens";

export const metadata = { title: "Test links · 딸깍 디자인 시스템" };

// 테스트 화면은 이 사이트에 옮겨 오지 않고 링크만 모은다. 평가 기록(evals/)이 합쳐지면 여기에 자동으로 나온다
export default function TestLinksPage() {
  const links = getTestLinks();

  return (
    <DocPage
      href="/prototypes/records"
      category="Prototypes"
      title="Test links"
      description="화면 만들기 스킬을 시험하며 만든 화면의 링크다. 같은 시나리오끼리 모여 있고, 평가 기록(evals/)을 올리면 자동으로 더해진다."
      toc={[]}
      wide
    >
      <Card className="gap-0 overflow-hidden p-0">
        <div className={`hidden border-b border-neutral-weak bg-neutral-muted px-16 py-10 text-label-sm text-neutral-muted ${COLUMNS}`}>
          <span>시나리오</span>
          <span>화면</span>
          <span>만든 사람</span>
          <span>피드백 · 시간</span>
          <span>승인 버전</span>
          <span>기록</span>
        </div>
        <ul className="divide-y divide-neutral-weak">
          {links.map((link) => (
            <Row key={link.name} {...link} />
          ))}
        </ul>
      </Card>
    </DocPage>
  );
}

// 표(임시): 표가 디자인 시스템에 없어 사이트에서만 Card 안에 그린다. 휴대폰은 같은 정보를 화면 이름 위아래에 보인다
const COLUMNS = "lg:grid lg:grid-cols-[168px_minmax(0,1fr)_56px_112px_64px_32px] lg:items-center lg:gap-16";

function Row({ scenario, round, kind, name, link, owner, feedback, minutes, approved, record }: TestLink) {
  const effort = [feedback && `${feedback}번`, minutes && `${minutes}분`].filter(Boolean).join(" · ");
  // 다른 브랜치의 화면은 새 탭으로 연다. 줄 전체가 링크다
  const props = { className: "block break-words text-emphasis-md text-neutral after:absolute after:inset-0" };

  return (
    <li className={`relative px-16 py-12 hover:bg-transparent-pressed ${COLUMNS}`}>
      <span className="flex items-center gap-6 whitespace-nowrap text-body-sm text-neutral-muted">
        <Badge>{`시나리오 ${scenario}`}</Badge>
        {kind}
      </span>
      <div className="mt-6 min-w-0 pr-40 lg:mt-0 lg:pr-0">
        {!link ? (
          <span className="block break-words text-emphasis-md text-neutral">{name}</span>
        ) : link.startsWith("/") ? (
          <Link href={link} {...props}>{name}</Link>
        ) : (
          <a href={link} target="_blank" rel="noreferrer" {...props}>{name}</a>
        )}
        {round && <p className="mt-4 hidden text-body-sm text-neutral-muted lg:block">{round}</p>}
        <p className="mt-4 text-body-sm text-neutral-muted lg:hidden">{[owner, round, effort, approved].filter(Boolean).join(" · ")}</p>
      </div>
      <Cell>{owner}</Cell>
      <Cell>{effort}</Cell>
      <Cell>{approved}</Cell>
      <TextButton asChild size="sm" className="absolute top-12 right-16 z-10 mx-0 -mr-12 lg:relative lg:inset-auto lg:-mx-12">
        <Link href={`/prototypes/records/${record}`} aria-label={`${name} 테스트 기록`}>
          기록
        </Link>
      </TextButton>
    </li>
  );
}

function Cell({ children }: { children?: React.ReactNode }) {
  return <span className="hidden text-body-sm text-neutral-muted lg:block">{children || "—"}</span>;
}
