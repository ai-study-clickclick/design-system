import { icons } from "lucide-react";
import DocPage from "../../doc-page";
import IconBrowser from "./icon-browser";
import meta from "./lucide-meta.json";
import { readPool, scopeIds } from "./read-icons";

export const metadata = { title: "Icons · 딸깍 디자인 시스템" };

const kebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])([0-9])/g, "$1-$2").toLowerCase();

// Lucide 카테고리의 한글 이름. 카테고리 목록은 lucide-meta.json(scripts/build-lucide-meta.mjs가 만듦)이 기준이다
const KO: Record<string, string> = {
  accessibility: "접근성", account: "계정 · 접근", ai: "AI", animals: "동물", arrows: "화살표", buildings: "건물",
  charts: "차트", communication: "대화", connectivity: "연결", cursors: "커서", design: "디자인", development: "개발",
  devices: "기기", education: "교육", emoji: "이모지", files: "파일", finance: "금융", "food-beverage": "음식 · 음료",
  gaming: "게임", home: "집", layout: "레이아웃", "letters-digits": "글자 · 숫자", logistics: "물류", mail: "메일",
  math: "수학", medical: "의료", multimedia: "미디어", nature: "자연", navigation: "길찾기 · 장소", notifications: "알림",
  people: "사람", photography: "사진", science: "과학", security: "보안", shapes: "도형", shopping: "쇼핑", social: "소셜",
  sports: "스포츠", sustainability: "환경", text: "글자 서식", time: "시간 · 날짜", tools: "도구", transportation: "교통",
  travel: "여행", weather: "날씨",
};

type Item = {
  name: string;
  label: string;
  search: string;
  cats: string[];
  Line?: (typeof icons)[keyof typeof icons];
  line?: string;
  solid?: string;
};
const info = meta.icons as Record<string, { c: string[]; t: string[] }>;

// 선은 Lucide 그대로, 채움은 직접 그린 모음(DESIGN.md "아이콘 채움 규칙"). 모음에 넣으면 이 페이지에 자동으로 나온다
export default function IconsPage() {
  const pool = readPool();
  const byName = new Map(pool.map((p) => [p.name, p]));
  const make = (name: string, id: string, p?: (typeof pool)[number]): Item => {
    const m = info[id] ?? { c: [], t: [] };
    const label = p?.label ?? "";
    return {
      name,
      label,
      cats: m.c,
      search: [name, kebab(name), label, ...m.t].join(" ").toLowerCase(),
      Line: icons[(p?.lucide ?? name) as keyof typeof icons],
      line: p?.line,
      solid: p?.solid,
    };
  };
  const items = Object.keys(icons).map((name) => make(name, name, byName.get(name)));
  // Lucide에 없는 변형(내역 원화 등)도 넣는다. 카테고리는 바탕 아이콘을 따른다
  for (const p of pool) if (!(p.name in icons)) items.push(make(p.name, p.lucide, p));
  items.sort((a, b) => a.name.localeCompare(b.name));

  // 한 아이콘이 여러 카테고리에 들어갈 수 있다(Lucide 사이트와 같음)
  const groups = meta.categories
    .map((c) => ({ id: c.id, label: KO[c.id] ?? c.title, items: items.filter((i) => i.cats.includes(c.id)) }))
    .filter((g) => g.items.length);

  return (
    <DocPage
      href="/docs/icons"
      category="Icons"
      title="Icons"
      description={`선 아이콘은 Lucide(${meta.version})를 그대로 쓴다. 채움(solid) 아이콘은 규칙(DESIGN.md 아이콘 채움 규칙)대로 직접 그려 src/components/icons/fill에 쌓고, 넣으면 이 목록에 자동으로 나온다. 코드에서는 lucide-react의 같은 이름으로 쓴다. 카테고리는 Lucide 원본 저장소의 분류이고, 한 아이콘이 여러 카테고리에 나올 수 있다.`}
      toc={[]}
      wide
    >
      <IconBrowser
        total={items.length}
        solids={pool.filter((p) => p.solid).length}
        categories={groups.map((g) => ({ value: g.id, label: g.label, count: g.items.length }))}
      >
        {groups.map((g) => (
          <section key={g.id} data-cat={g.id} aria-labelledby={`cat-${g.id}`} className="mb-40 scroll-mt-160">
            <h2 id={`cat-${g.id}`} className="mb-12 flex items-baseline gap-8 text-title-sm">
              {g.label}
              <span className="text-label-sm text-neutral-subtle">{g.items.length}</span>
            </h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-8">
              {g.items.map(({ name, label, search, Line, line, solid }) => (
                <li
                  key={name}
                  data-icon={search}
                  title={name}
                  data-solid={solid ? "1" : "0"}
                  className="flex flex-col items-center gap-8 rounded-md bg-neutral-muted px-8 pt-16 pb-12"
                >
                  <div className="flex min-h-[48px] items-center gap-12">
                    <span data-kind="line">{line ? <Svg svg={line} /> : Line ? <Line /> : null}</span>
                    {solid && (
                      <span data-kind="solid">
                        <Svg svg={scopeIds(solid, g.id)} />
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
          </section>
        ))}
      </IconBrowser>
    </DocPage>
  );
}

// 모음의 SVG 파일을 그대로 넣는다(크기는 감싼 영역의 CSS가 정한다)
function Svg({ svg }: { svg: string }) {
  return <span className="flex" dangerouslySetInnerHTML={{ __html: svg }} />;
}
