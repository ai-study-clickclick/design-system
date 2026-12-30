import fs from "node:fs";
import path from "node:path";

// 폴더 이름 규칙(YYMMDD-topic)에 맞는 폴더만 화면으로 본다. 가장 나중에 만든 화면이 위에 온다
const SCREEN_FOLDER = /^\d{6}-[a-z0-9-]+$/;

// 비교 페이지("<화면>-compare")는 그 화면의 순서를 따라가고, 그 화면 바로 위에 온다
const COMPARE = "-compare";

// 만든 순서: page.tsx에 적힌 첫 버전의 createdAt(예: "26.12.23 08:44")을 쓰고, 없으면 폴더 이름의 날짜를 쓴다
function createdKey(dir: string, name: string): string {
  if (name.endsWith(COMPARE)) return createdKey(dir, name.slice(0, -COMPARE.length)) + COMPARE;
  const file = path.join(dir, name, "page.tsx");
  const source = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const createdAt = source.match(/createdAt: "(\d{2})\.(\d{2})\.(\d{2}) (\d{2}:\d{2})"/);
  const time = createdAt ? `${createdAt[1]}${createdAt[2]}${createdAt[3]} ${createdAt[4]}` : name.slice(0, 6);
  return `${time} ${name}`;
}

// 목록에 함께 보일 마지막 버전. 버전이 없는 화면은 비워 둔다
export function getScreenInfo(name: string): { name: string; version?: string } {
  const file = path.join(process.cwd(), "src/app/prototypes", name, "page.tsx");
  const source = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  return { name, version: [...source.matchAll(/name: "(v[^"]+)"/g)].at(-1)?.[1] };
}

export function getScreens() {
  const dir = path.join(process.cwd(), "src/app/prototypes");
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && SCREEN_FOLDER.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => (createdKey(dir, a) < createdKey(dir, b) ? 1 : -1));
}
