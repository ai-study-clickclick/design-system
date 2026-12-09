// Lucide 원본 저장소(github.com/lucide-icons/lucide)의 아이콘별 정보(카테고리 · 태그)를
// 사이트 Icons 페이지가 읽는 JSON으로 만든다. lucide-react 판을 올리면 같은 판의 태그로 다시 실행한다.
// 사용: node scripts/build-lucide-meta.mjs <lucide 저장소 폴더>
//   (git clone --depth 1 --branch <판> --filter=blob:none --sparse https://github.com/lucide-icons/lucide.git)
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repo = process.argv[2];
if (!repo) throw new Error("lucide 저장소 폴더를 인수로 준다");
const version = JSON.parse(readFileSync("node_modules/lucide-react/package.json", "utf8")).version;

const read = (dir) =>
  Object.fromEntries(
    readdirSync(join(repo, dir))
      .filter((f) => f.endsWith(".json"))
      .map((f) => [f.slice(0, -5), JSON.parse(readFileSync(join(repo, dir, f), "utf8"))]),
  );
const cats = read("categories");
const raw = read("icons");

// "$extends:<아이콘>"은 그 아이콘의 카테고리를 물려받는다
const resolve = (name, seen = new Set()) => {
  if (seen.has(name) || !raw[name]) return [];
  seen.add(name);
  return [...new Set((raw[name].categories ?? []).flatMap((c) => (c.startsWith("$extends:") ? resolve(c.slice(9), seen) : [c])))];
};

// 키는 lucide-react 이름(PascalCase)이다: grid-3x3 → Grid3x3
const pascal = (id) => id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const icons = Object.fromEntries(
  Object.keys(raw)
    .sort()
    .map((name) => [pascal(name), { c: resolve(name), t: raw[name].tags ?? [] }]),
);
const categories = Object.keys(cats)
  .sort()
  .map((id) => ({ id, title: cats[id].title }));

writeFileSync("src/app/docs/icons/lucide-meta.json", JSON.stringify({ version, categories, icons }) + "\n");
console.log(`lucide ${version}: 아이콘 ${Object.keys(icons).length}개 · 카테고리 ${categories.length}개`);
