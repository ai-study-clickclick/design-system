import Link from "next/link";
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
      description="화면 테스트의 링크와 기록을 모아 본다."
      toc={[]}
      wide
    >
      <div className={`hidden h-40 rounded-sm bg-neutral-weak px-16 text-label-sm text-neutral-muted ${COLUMNS}`}>
        <span>시나리오</span>
        <span>화면</span>
        <span>만든 사람</span>
        <span>피드백</span>
        <span>시간</span>
        <span>승인 버전</span>
      </div>
      <ul>
        {links.map((link) => (
          <Row key={link.name} {...link} />
        ))}
      </ul>
    </DocPage>
  );
}

// 표(임시): 표가 디자인 시스템에 없어 사이트에서만 그린다. shadcn/ui Table처럼 바깥 테두리 없이 가로줄로 나누고, 머리줄만 둥근 연한 회색 면으로 깐다
// 휴대폰은 화면 이름 아래 한 줄에 시나리오 · 만든 사람 · 회차 · 승인 버전만 모은다
// table 태그 대신 목록 + grid로 그린다. Safari는 tr에 relative가 안 먹어 줄 전체 링크가 마지막 줄로 열릴 수 있다
const COLUMNS = "lg:grid lg:grid-cols-[152px_minmax(0,1fr)_72px_56px_72px_64px_40px] lg:items-center lg:gap-16";

function Row({ scenario, round, kind, name, link, owner, feedback, minutes, approved, record }: TestLink) {
  const times = feedback && `${feedback}번`;
  const spent = minutes && `${minutes}분`;
  // 다른 브랜치의 화면은 새 탭으로 연다. 줄 전체가 링크다
  const props = { className: "break-words after:absolute after:inset-0" };

  return (
    <li className={`relative flex items-center gap-16 border-b border-neutral-muted px-8 hover:bg-neutral-muted lg:px-16 ${COLUMNS}`}>
      <Cell>
        <span className="inline-block w-24 text-neutral">{scenario}</span>
        {kind}
      </Cell>
      <div className="min-w-0 flex-1 py-12 text-neutral">
        <span className="text-emphasis-md">
          {!link ? (
            name
          ) : link.startsWith("/") ? (
            <Link href={link} {...props}>{name}</Link>
          ) : (
            <a href={link} target="_blank" rel="noreferrer" {...props}>{name}</a>
          )}
        </span>
        {round && <span className="ml-8 hidden text-body-sm text-neutral-muted lg:inline">{round}</span>}
        <p className="mt-4 text-body-sm text-neutral-muted lg:hidden">
          {[`시나리오 ${scenario} ${kind ?? ""}`.trim(), owner, round, approved].filter(Boolean).join(" · ")}
        </p>
      </div>
      <Cell>{owner}</Cell>
      <Cell>{times}</Cell>
      <Cell>{spent}</Cell>
      <Cell>{approved}</Cell>
      <TextButton asChild size="sm" className="relative z-10 -mx-12 lg:justify-self-end">
        <Link href={`/prototypes/records/${record}`} aria-label={`${name} 테스트 기록`}>
          기록
        </Link>
      </TextButton>
    </li>
  );
}

function Cell({ children }: { children?: React.ReactNode }) {
  return <span className="hidden text-body-md whitespace-nowrap text-neutral-muted lg:block">{children}</span>;
}
