import fs from "node:fs";
import path from "node:path";

// 프로토타입 목록 · 왼쪽 메뉴 · 테스트 기록이 함께 쓰는 화면 정보. 따로 적어 두지 않고 화면 폴더(page.tsx) · 브리프 · 평가 기록(evals/)에서 읽는다
// 폴더 이름 규칙(YYMMDD-topic)에 맞는 폴더만 화면으로 본다
const SCREEN_FOLDER = /^\d{6}-[a-z0-9-]+$/;
// 비교 페이지: "<화면>-compare"
const COMPARE = "-compare";

const DIR = path.join(process.cwd(), "src/app/prototypes");
const EVALS = path.join(process.cwd(), "evals");
const read = (file: string) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "");

// 화면 주인(브리프 owner, GitHub 아이디)을 팀에서 부르는 이름으로 보인다. 없는 아이디는 그대로 쓴다
const PEOPLE: Record<string, string> = { "1nah": "한나", sujinkim77: "수진", jisoouuu: "지수" };

export type Result = {
  /** docs/EVAL.md 시나리오 번호 */
  scenario: number;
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
    for (const line of read(path.join(EVALS, `${record}.md`)).split("\n")) {
      if (!line.startsWith("|")) continue;
      const row = cells(line);
      if (row[0] === "#") head = row;
      const scenario = Number(row[0]?.match(/^(\d+)(?: \([^)]*\))?$/)?.[1]);
      const name = row[1]?.match(/\/prototypes\/(\d{6}-[a-z0-9-]+)/)?.[1];
      if (!scenario || !name || !/프로토타입|링크/.test(head[1] ?? "") || results.has(name)) continue;
      const cell = (label: string) => {
        const value = row[head.findIndex((h) => h.startsWith(label))]?.replace(/`/g, "");
        return value && value !== "—" ? value : undefined;
      };
      results.set(name, {
        scenario,
        record,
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
// 묶음 안에 평가 기록이 있는 화면이 하나라도 있으면 테스트다
export function getScreenTrees(): { tests: ScreenTree[]; screens: ScreenTree[] } {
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
  const isTest = (t: ScreenTree) => [t.screen, ...t.related].some((s) => s.result);
  return { tests: trees.filter(isTest), screens: trees.filter((t) => !isTest(t)) };
}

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
      return { id, title: source.match(/^# (.+)$/m)?.[1].trim() ?? id, owner: PEOPLE[by], source };
    });
}
