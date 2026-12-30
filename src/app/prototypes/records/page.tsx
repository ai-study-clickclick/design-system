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
      <table className="w-full text-left text-body-md">
        <thead className="hidden lg:table-header-group">
          <tr className="border-b border-neutral-weak text-neutral-muted">
            <Head className="w-[168px]">시나리오</Head>
            <Head>화면</Head>
            <Head className="w-[88px]">만든 사람</Head>
            <Head className="w-[72px]">피드백</Head>
            <Head className="w-[88px]">시간</Head>
            <Head className="w-[80px]">승인 버전</Head>
            <Head className="w-[56px]">
              <span className="sr-only">기록</span>
            </Head>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <Row key={link.name} {...link} />
          ))}
        </tbody>
      </table>
    </DocPage>
  );
}

// 표(임시): 표가 디자인 시스템에 없어 사이트에서만 그린다. shadcn/ui Table처럼 바깥 테두리 · 머리 배경 없이 가로줄로만 나눈다
// 휴대폰은 화면 이름 아래 한 줄에 시나리오 · 만든 사람 · 회차 · 승인 버전만 모은다
function Row({ scenario, round, kind, name, link, owner, feedback, minutes, approved, record }: TestLink) {
  const times = feedback && `${feedback}번`;
  const spent = minutes && `${minutes}분`;
  // 다른 브랜치의 화면은 새 탭으로 연다. 줄 전체가 링크다
  const props = { className: "break-words after:absolute after:inset-0" };

  return (
    <tr className="relative border-b border-neutral-weak hover:bg-transparent-pressed">
      <Cell>
        <span className="inline-block w-24 text-neutral">{scenario}</span>
        {kind}
      </Cell>
      <td className="px-8 py-12 text-neutral">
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
      </td>
      <Cell>{owner}</Cell>
      <Cell>{times}</Cell>
      <Cell>{spent}</Cell>
      <Cell>{approved}</Cell>
      <td className="w-[56px] px-8 text-right">
        <TextButton asChild size="sm" className="relative z-10 -mx-12">
          <Link href={`/prototypes/records/${record}`} aria-label={`${name} 테스트 기록`}>
            기록
          </Link>
        </TextButton>
      </td>
    </tr>
  );
}

function Head({ className, children }: { className?: string; children: React.ReactNode }) {
  return <th scope="col" className={`h-40 px-8 text-label-sm whitespace-nowrap ${className ?? ""}`}>{children}</th>;
}

function Cell({ children }: { children?: React.ReactNode }) {
  return <td className="hidden px-8 whitespace-nowrap text-neutral-muted lg:table-cell">{children}</td>;
}
