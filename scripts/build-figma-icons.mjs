// 채움 아이콘 모음(src/components/icons/fill)을 읽어 피그마 Icons 페이지에 아이콘 컴포넌트를 넣는 코드를 만든다
// 실행: node scripts/build-figma-icons.mjs > <임시 파일> (보통 /sync 3단계가 실행한다)
// 결과: 피그마 연결(use_figma)에 그대로 넣는 JavaScript
// - 아이콘 하나 = 컴포넌트 세트 하나. 이름은 코드와 같은 PascalCase(`docs/CONVENTIONS.md` "코드·피그마"), Variant는 style=line · solid
// - 선은 Lucide 원본(모음에 `-line.svg`가 있으면 그 파일), 채움은 모음의 SVG
// - 같은 이름이 있으면 SVG가 바뀐 Variant만 다시 그린다. 피그마에만 있는 아이콘은 지우지 않고 목록만 돌려준다
// 목록의 기준은 모음의 README 표다. 사이트 Icons 페이지(`src/app/docs/icons`)도 같은 표를 읽는다

import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { icons } from "lucide-react";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "src/components/icons/fill");
const pascal = (k) => k.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const read = (f) => fs.readFileSync(path.join(DIR, f), "utf8").trim();
const hash = (s) => createHash("sha1").update(s).digest("hex").slice(0, 12);

const rows = fs.readFileSync(path.join(DIR, "README.md"), "utf8").split("\n").filter((l) => /^\|\s*[a-z]/.test(l));
const list = [];
const missing = [];
for (const row of rows) {
  const [first, label, files] = row.split("|").slice(1, 4).map((c) => c.trim());
  const lucide = pascal(first.split(/[\s(]/)[0]);
  const names = [...files.matchAll(/`([^`]+\.svg)`/g)].map((m) => m[1]);
  const solidFile = names.find((n) => !n.endsWith("-line.svg"));
  const lineFile = names.find((n) => n.endsWith("-line.svg"));
  const name = solidFile ? pascal(solidFile.replace(".svg", "")) : lucide;
  let line = lineFile ? read(lineFile) : null;
  if (!line) {
    const C = icons[lucide];
    if (!C) { missing.push(name); continue; }
    line = renderToStaticMarkup(createElement(C, { color: "#000000" })).replace(/ class="[^"]*"/, "");
  }
  const solid = solidFile ? read(solidFile).replaceAll("currentColor", "#000000") : null;
  list.push({ name, label, line, solid, lineHash: hash(line), solidHash: solid ? hash(solid) : null });
}
if (missing.length) console.error("Lucide에서 못 찾은 이름:", missing.join(", "));

const code = `
const ICONS = ${JSON.stringify(list)};
let page = figma.root.children.find((p) => p.name === "Icons");
if (!page) { page = figma.createPage(); page.name = "Icons"; }
await figma.setCurrentPageAsync(page);
const result = { created: [], updated: [], same: [], extraInFigma: [] };
const sets = new Map(page.children.filter((n) => n.type === "COMPONENT_SET").map((n) => [n.name, n]));

function draw(comp, svg) {
  for (const c of [...comp.children]) c.remove();
  const frame = figma.createNodeFromSvg(svg);
  for (const c of [...frame.children]) comp.appendChild(c);
  frame.remove();
}
function makeVariant(style, svg, h) {
  const comp = figma.createComponent();
  comp.name = "style=" + style;
  comp.resize(24, 24);
  comp.fills = [];
  draw(comp, svg);
  comp.setPluginData("svg", h);
  return comp;
}

let x = 0, y = 0, col = 0;
for (const icon of ICONS) {
  const set = sets.get(icon.name);
  const want = [["line", icon.line, icon.lineHash], ...(icon.solid ? [["solid", icon.solid, icon.solidHash]] : [])];
  if (!set) {
    const comps = want.map(([s, svg, h]) => makeVariant(s, svg, h));
    const ns = figma.combineAsVariants(comps, page);
    ns.name = icon.name;
    ns.description = icon.label;
    ns.layoutMode = "HORIZONTAL"; ns.itemSpacing = 16; ns.paddingLeft = ns.paddingRight = ns.paddingTop = ns.paddingBottom = 16;
    ns.primaryAxisSizingMode = "AUTO"; ns.counterAxisSizingMode = "AUTO";
    ns.x = x; ns.y = y;
    col++; x += 120; if (col === 10) { col = 0; x = 0; y += 120; }
    result.created.push(icon.name);
    continue;
  }
  let changed = false;
  for (const [s, svg, h] of want) {
    const v = set.children.find((c) => c.name === "style=" + s);
    if (!v) { set.appendChild(makeVariant(s, svg, h)); changed = true; }
    else if (v.getPluginData("svg") !== h) { draw(v, svg); v.setPluginData("svg", h); changed = true; }
  }
  set.description = icon.label;
  (changed ? result.updated : result.same).push(icon.name);
}
const names = new Set(ICONS.map((i) => i.name));
result.extraInFigma = [...sets.keys()].filter((n) => !names.has(n));
return result;
`;
process.stdout.write(code);
