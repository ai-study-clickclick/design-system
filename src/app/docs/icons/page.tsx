import { icons } from "lucide-react";
import DocPage, { Section } from "../../doc-page";
import IconBrowser from "./icon-browser";
import { readPool, scopeIds } from "./read-icons";

export const metadata = { title: "Icons · 딸깍 디자인 시스템" };

const kebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();

// 선은 Lucide 그대로, 채움은 직접 그린 모음(DESIGN.md "아이콘 채움 규칙"). 모음에 넣으면 이 페이지에 자동으로 나온다
export default function IconsPage() {
  const pool = readPool();
  const solidOf = new Map(pool.filter((p) => p.solid && p.name === p.lucide).map((p) => [p.lucide, p]));
  const lineOf = new Map(pool.filter((p) => p.line && p.name === p.lucide).map((p) => [p.lucide, p.line!]));
  const all = Object.keys(icons).sort();
  const drawn = pool.filter((p) => p.solid).length;

  return (
    <DocPage
      href="/docs/icons"
      category="Icons"
      title="Icons"
      description="선 아이콘은 Lucide를 그대로 쓰고, 채움(solid) 아이콘은 규칙대로 직접 그려 모음에 쌓는다. 위 영역에서 크기 · 굵기 · 색을 바꿔 볼 수 있다."
      toc={[]}
      wide
    >
      <IconBrowser>
        <Section
          id="solid"
          title={`채움 아이콘 모음 (${drawn})`}
          description="src/components/icons/fill에 있는 아이콘이다. 새로 그리면 이 폴더에 SVG를 넣고 README 표에 한 줄 더한다. 피그마는 /sync로 맞춘다."
        >
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-8">
            {pool.map((p) => {
              const Line = icons[p.lucide as keyof typeof icons];
              return (
                <Cell key={p.name} name={p.name} label={p.label} hasSolid={!!p.solid}>
                  <span data-kind="line">
                    {p.line ? <Svg svg={p.line} /> : Line ? <Line /> : null}
                  </span>
                  {p.solid ? (
                    <span data-kind="solid"><Svg svg={scopeIds(p.solid, "pool")} /></span>
                  ) : (
                    <span data-kind="solid" className="text-label-sm text-neutral-subtle">선 그대로</span>
                  )}
                </Cell>
              );
            })}
          </ul>
        </Section>

        <Section id="all" title={`전체 Lucide (${all.length})`} description="Lucide 전체 목록이다. 채움 아이콘이 있는 것은 아래에 함께 나온다. 코드에서는 lucide-react의 같은 이름으로 쓴다.">
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-8">
            {all.map((name) => {
              const Line = icons[name as keyof typeof icons];
              const solid = solidOf.get(name);
              const line = lineOf.get(name);
              return (
                <Cell key={name} name={name} label={solid?.label ?? ""} extra={kebab(name)} hasSolid={!!solid?.solid}>
                  <span data-kind="line">{line ? <Svg svg={line} /> : <Line />}</span>
                  {solid?.solid && (
                    <span data-kind="solid"><Svg svg={scopeIds(solid.solid, "all")} /></span>
                  )}
                </Cell>
              );
            })}
          </ul>
        </Section>
      </IconBrowser>
    </DocPage>
  );
}

function Cell({ name, label, extra = "", hasSolid, children }: { name: string; label: string; extra?: string; hasSolid: boolean; children: React.ReactNode }) {
  return (
    <li
      data-icon={`${name} ${extra} ${label}`.toLowerCase()}
      data-solid={hasSolid ? "1" : "0"}
      className="flex flex-col items-center gap-8 rounded-md bg-neutral-muted px-8 pb-12 pt-16"
    >
      <div className="flex min-h-[48px] items-center gap-12">{children}</div>
      <p className="w-full truncate text-center text-label-sm" title={name}>{name}</p>
      {label && <p className="-mt-6 text-label-sm text-neutral-muted">{label}</p>}
    </li>
  );
}

// 모음의 SVG 파일을 그대로 넣는다(크기는 감싼 영역의 CSS가 정한다)
function Svg({ svg }: { svg: string }) {
  return <span className="flex" dangerouslySetInnerHTML={{ __html: svg }} />;
}
