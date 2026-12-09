import { icons } from "lucide-react";
import DocPage from "../../doc-page";
import IconBrowser from "./icon-browser";
import { readPool, scopeIds } from "./read-icons";

export const metadata = { title: "Icons · 딸깍 디자인 시스템" };

const kebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();

type Item = { name: string; label: string; Line?: (typeof icons)[keyof typeof icons]; line?: string; solid?: string };

// 선은 Lucide 그대로, 채움은 직접 그린 모음(DESIGN.md "아이콘 채움 규칙"). 모음에 넣으면 이 페이지에 자동으로 나온다
export default function IconsPage() {
  const pool = readPool();
  const byName = new Map(pool.map((p) => [p.name, p]));
  const items: Item[] = Object.keys(icons).map((name) => {
    const p = byName.get(name);
    return { name, label: p?.label ?? "", Line: icons[name as keyof typeof icons], line: p?.line, solid: p?.solid };
  });
  // Lucide에 없는 변형(내역 원화 등)도 같은 목록에 넣는다
  for (const p of pool) if (!(p.name in icons)) items.push({ name: p.name, label: p.label, line: p.line, solid: p.solid, Line: icons[p.lucide as keyof typeof icons] });
  items.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <DocPage
      href="/docs/icons"
      category="Icons"
      title="Icons"
      description="선 아이콘은 Lucide를 그대로 쓴다. 채움(solid) 아이콘은 규칙(DESIGN.md 아이콘 채움 규칙)대로 직접 그려 src/components/icons/fill에 쌓고, 넣으면 이 목록에 자동으로 나온다. 코드에서는 lucide-react의 같은 이름으로 쓴다."
      toc={[]}
      wide
    >
      <IconBrowser total={items.length} solids={pool.filter((p) => p.solid).length}>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-8">
          {items.map(({ name, label, Line, line, solid }) => (
            <li
              key={name}
              data-icon={`${name} ${kebab(name)} ${label}`.toLowerCase()}
              data-solid={solid ? "1" : "0"}
              className="flex flex-col items-center gap-8 rounded-md bg-neutral-muted px-8 pt-16 pb-12"
            >
              <div className="flex min-h-[48px] items-center gap-12">
                <span data-kind="line">{line ? <Svg svg={line} /> : Line ? <Line /> : null}</span>
                {solid && (
                  <span data-kind="solid">
                    <Svg svg={scopeIds(solid, "i")} />
                  </span>
                )}
              </div>
              <p className="w-full truncate text-center text-label-sm" title={name}>
                {name}
              </p>
              {label && <p className="-mt-6 text-label-sm text-neutral-muted">{label}</p>}
            </li>
          ))}
        </ul>
      </IconBrowser>
    </DocPage>
  );
}

// 모음의 SVG 파일을 그대로 넣는다(크기는 감싼 영역의 CSS가 정한다)
function Svg({ svg }: { svg: string }) {
  return <span className="flex" dangerouslySetInnerHTML={{ __html: svg }} />;
}
