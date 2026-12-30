import fs from "node:fs";
import path from "node:path";

// 프로토타입 목록 · 왼쪽 메뉴 · 테스트 링크가 함께 쓰는 화면 정보. 따로 적어 두지 않고 화면 폴더(page.tsx) · 브리프 · 평가 기록(evals/)에서 읽는다
// 폴더 이름 규칙(YYMMDD-topic)에 맞는 폴더만 화면으로 본다
const SCREEN_FOLDER = /^\d{6}-[a-z0-9-]+$/;
// 비교 페이지: "<화면>-compare"
const COMPARE = "-compare";

const DIR = path.join(process.cwd(), "src/app/prototypes");
const EVALS = path.join(process.cwd(), "evals");
const read = (file: string) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "");

// 화면 주인(브리프 owner, GitHub 아이디)을 팀에서 부르는 이름으로 보인다. 없는 아이디는 그대로 쓴다
const PEOPLE: Record<string, string> = { "1nah": "한나", sujinkim77: "수진", jisoouuu: "지수" };

// 이름에 아이디가 없는 옛 기록 파일의 만든 사람
const OLD_RECORDS: Record<string, string> = { "261204-generate-screen": "한나", "261218-generate-screen": "수진" };

export type Result = {
  /** docs/EVAL.md 시나리오 번호 */
  scenario: number;
  /** "2회차"처럼 번호 옆에 적은 회차 */
  round?: string;
  /** 화면 주소. 다른 브랜치에 있는 화면은 그 브랜치의 미리보기 주소 */
  link?: string;
  /** 평가 기록 파일 이름(확장자 없음) */
  record: string;
  issue?: string;
  feedback?: string;
  minutes?: string;
  approved?: string;
};

export type ScreenInfo = {
  name: string;
  /** 브리프 제목 */
  title?: string;
  /** 화면 성격(docs/PATTERNS.md) */
  kind?: string;
  owner?: string;
  versions: string[];
  createdAt: string;
  updatedAt: string;
  compare: boolean;
  result?: Result;
};

/** 원래 화면 하나와 그 아래 연관 화면(비교 페이지 · 같은 주제나 같은 시나리오의 지난 화면) */
export type ScreenTree = { screen: ScreenInfo; related: ScreenInfo[] };

const cells = (line: string) => line.split("|").slice(1, -1).map((c) => c.trim());

// 평가 기록의 "| # | … |" 표에서 화면마다 한 줄 결과를 읽는다. 칸 이름으로 찾아서 표 모양이 조금 달라도 된다
function readResults() {
  const results = new Map<string, Result>();
  for (const record of getRecords().map((r) => r.id).reverse()) {
    let head: string[] = [];
    const source = read(path.join(EVALS, `${record}.md`));
    for (const line of source.split("\n")) {
      if (!line.startsWith("|")) continue;
      const row = cells(line);
      if (row[0] === "#") head = row;
      const scenario = Number(row[0]?.match(/^(\d+)(?: \([^)]*\))?$/)?.[1]);
      const round = row[0]?.match(/\((\d+회차)\)/)?.[1];
      const name = row[1]?.match(/\/prototypes\/(\d{6}-[a-z0-9-]+)/)?.[1];
      if (!scenario || !name || !/프로토타입|링크/.test(head[1] ?? "") || results.has(name)) continue;
      const cell = (label: string) => {
        const value = row[head.findIndex((h) => h.startsWith(label))]?.replace(/`/g, "");
        return value && value !== "—" ? value : undefined;
      };
      results.set(name, {
        scenario,
        round,
        record,
        // 이 사이트에 있는 화면은 사이트 안 주소, 없으면 기록에 적힌 미리보기 주소를 쓴다
        link: fs.existsSync(path.join(DIR, name))
          ? `/prototypes/${name}`
          : source.match(new RegExp(`https://[\\w.-]+\\.vercel\\.app/prototypes/${name}(?![\\w-])`))?.[0],
        issue: cell("첫 시안에서 걸린 것") ?? cell("통과 못한 항목"),
        feedback: cell("피드백 횟수")?.match(/^\d+/)?.[0],
        minutes: cell("걸린 시간")?.match(/^약 \d+|^\d+/)?.[0],
        approved: cell("승인 버전")?.match(/^v[\d.]+/)?.[0],
      });
    }
  }
  return results;
}

function getScreens(): ScreenInfo[] {
  const results = readResults();
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && SCREEN_FOLDER.test(entry.name))
    .map(({ name }) => {
      const compare = name.endsWith(COMPARE);
      const source = read(path.join(DIR, name, "page.tsx"));
      const brief = read(path.join(process.cwd(), "briefs", `${compare ? name.slice(0, -COMPARE.length) : name}.md`));
      const owner = brief.match(/^owner: *(\S+)/m)?.[1] ?? source.match(/요청 ([\w-]+)/)?.[1];
      const times = [...source.matchAll(/createdAt: "([\d.]+ [\d:]+)"/g)].map((m) => m[1]);
      const day = name.slice(0, 6).replace(/(\d\d)(\d\d)(\d\d)/, "$1.$2.$3");
      return {
        name,
        compare,
        title: compare ? "1차 · 2차 첫 시안 비교" : brief.match(/^# (.+)$/m)?.[1].trim(),
        kind: source.match(/화면 성격: ([^(\n]+)/)?.[1].trim(),
        owner: owner && (PEOPLE[owner] ?? owner),
        versions: [...source.matchAll(/name: "(v[^"]+)"/g)].map((m) => m[1]),
        createdAt: times[0] ?? day,
        updatedAt: times.at(-1) ?? day,
        result: compare ? undefined : results.get(name),
      };
    })
    .sort((a, b) => (a.createdAt + a.name < b.createdAt + b.name ? 1 : -1));
}

// 같은 주제(폴더 이름에서 날짜를 뺀 것)거나 같은 시나리오면 한 묶음이다. 가장 나중에 만든 화면이 원래 화면이 되고 나머지가 그 아래로 간다
export function getScreenTrees(): ScreenTree[] {
  const all = getScreens();
  const topic = (s: ScreenInfo) => (s.compare ? s.name.slice(0, -COMPARE.length) : s.name).slice(7);
  const trees: ScreenTree[] = [];
  for (const screen of all.filter((s) => !s.compare)) {
    const tree = trees.find((t) =>
      [t.screen, ...t.related].some((s) => topic(s) === topic(screen) || (s.result && s.result.scenario === screen.result?.scenario)),
    );
    if (tree) tree.related.push(screen);
    else trees.push({ screen, related: [] });
  }
  for (const page of all.filter((s) => s.compare)) {
    const tree = trees.find((t) => [t.screen, ...t.related].some((s) => topic(s) === topic(page)));
    if (tree) tree.related.unshift(page);
    else trees.push({ screen: page, related: [] });
  }
  return trees;
}

export type TestLink = Result & { name: string; owner?: string; /** docs/EVAL.md 시나리오의 화면 성격 */ kind?: string };

/** 테스트 화면 링크. 화면은 저마다의 평가 브랜치에 두고, 기록(evals/)에 적힌 주소만 모은다. 시나리오 번호 순서, 같은 번호는 최근 것이 위 */
export function getTestLinks(): TestLink[] {
  const kinds = new Map(
    read(path.join(process.cwd(), "docs/EVAL.md"))
      .split("### 1-3")[0]
      .split("\n")
      .map(cells)
      .filter((row) => /^\d+$/.test(row[0] ?? ""))
      .map((row) => [Number(row[0]), row[1]]),
  );
  const owners = new Map(getRecords().map((r) => [r.id, r.owner]));
  return [...readResults()]
    .map(([name, result]) => ({ ...result, name, owner: owners.get(result.record), kind: kinds.get(result.scenario) }))
    .sort((a, b) => a.scenario - b.scenario || (a.record + a.name < b.record + b.name ? 1 : -1));
}

/** 기록에 적힌 화면 이름의 주소. 사이트에도 기록에도 주소가 없으면 undefined */
export const getScreenLink = (name: string) =>
  fs.existsSync(path.join(DIR, name)) ? `/prototypes/${name}` : readResults().get(name)?.link;

/** 평가 기록 파일. 최근 것이 위 */
export function getRecords() {
  if (!fs.existsSync(EVALS)) return [];
  return fs
    .readdirSync(EVALS)
    .filter((f) => /^\d{6}-.+\.md$/.test(f))
    .sort()
    .reverse()
    .map((f) => {
      const id = f.replace(/\.md$/, "");
      const source = read(path.join(EVALS, f));
      const by = id.slice(7);
      return { id, title: source.match(/^# (.+)$/m)?.[1].trim() ?? id, owner: PEOPLE[by] ?? OLD_RECORDS[id], source };
    });
}
