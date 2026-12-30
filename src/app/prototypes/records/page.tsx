import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ListItem } from "@/components/ui/list-item";
import { TextButton } from "@/components/ui/text-button";
import DocPage, { Section } from "../../doc-page";
import { getRecords, getScreenTrees } from "../screens";

export const metadata = { title: "Test records · 딸깍 디자인 시스템" };

// 표(임시): 표가 디자인 시스템에 없어 사이트에서만 Card 안에 그린다
export default function RecordsPage() {
  const records = getRecords();
  const rows = getScreenTrees()
    .tests.flatMap((t) => [t.screen, ...t.related])
    .flatMap((s) => (s.result ? [{ ...s, result: s.result }] : []))
    .sort((a, b) => a.result.scenario - b.result.scenario || (a.name < b.name ? 1 : -1));

  return (
    <DocPage
      href="/prototypes/records"
      category="Prototypes"
      title="Test records"
      description="팀원이 돌린 화면 테스트를 한곳에 모았다. 시나리오 번호 순서다."
      toc={[]}
      wide
    >
      <Section id="summary" title="한눈에 보기">
        <Card className="block overflow-x-auto p-0">
          <table className="w-full min-w-[880px] text-left text-body-sm">
            <thead className="bg-neutral-muted text-label-sm text-neutral-muted">
              <tr>
                {["번호", "화면", "만든 사람", "첫 시안에서 걸린 것", "피드백", "걸린 시간", "승인 버전"].map((h) => (
                  <th key={h} className="px-12 py-10 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-weak">
              {rows.map(({ name, title, owner, result }) => (
                <tr key={name} className="align-top">
                  <td className="px-12 py-12 text-neutral">{result.scenario}</td>
                  <td className="px-12 py-12">
                    <TextButton asChild className="whitespace-nowrap text-neutral"><Link href={`/prototypes/${name}`}>{name}</Link></TextButton>
                    <span className="mt-4 block text-neutral-muted">{title}</span>
                  </td>
                  <td className="px-12 py-12 whitespace-nowrap text-neutral">{owner ?? "—"}</td>
                  <td className="min-w-[240px] px-12 py-12 text-neutral-muted">
                    <span className="line-clamp-3">{result.issue ?? "—"}</span>
                    <TextButton asChild size="sm" className="mt-4"><Link href={`/prototypes/records/${result.record}`}>기록 보기</Link></TextButton>
                  </td>
                  <td className="px-12 py-12 whitespace-nowrap text-neutral">{result.feedback ? `${result.feedback}번` : "—"}</td>
                  <td className="px-12 py-12 whitespace-nowrap text-neutral">{result.minutes ? `${result.minutes}분` : "—"}</td>
                  <td className="px-12 py-12 whitespace-nowrap text-neutral">{result.approved ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </Section>
      <Section id="files" title="기록 전체 보기">
        <Card className="gap-0 overflow-hidden p-0">
        <ul className="divide-y divide-neutral-weak">
          {records.map(({ id, title, owner }) => (
            <li key={id}>
              <Link href={`/prototypes/records/${id}`} className="block">
                <ListItem title={id} description={[owner, title].filter(Boolean).join(" · ")} withArrow />
              </Link>
            </li>
          ))}
        </ul>
        </Card>
      </Section>
    </DocPage>
  );
}
