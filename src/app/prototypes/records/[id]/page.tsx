import { notFound } from "next/navigation";
import DocPage from "../../../doc-page";
import { getRecords } from "../../screens";
import Markdown from "../markdown";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getRecords().map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props) {
  return { title: `${(await params).id} · 딸깍 디자인 시스템` };
}

export default async function RecordPage({ params }: Props) {
  const { id } = await params;
  const record = getRecords().find((r) => r.id === id);
  if (!record) notFound();

  return (
    <DocPage href={`/prototypes/records/${id}`} category="Test records" title={record.title} description={[record.owner, `evals/${id}.md`].filter(Boolean).join(" · ")} toc={[]} wide>
      <Markdown source={record.source.replace(/^# .+\n/, "")} />
    </DocPage>
  );
}
