// 규칙 문서 4개에서 지금 만드는 화면에 필요한 규칙만 뽑아 보여 준다. 문서를 고치지 않는다
// 표시 쓰는 법: docs/CONVENTIONS.md "읽는 때 표시"
//
// npm run -s rules -- types                                        화면 성격 고르기
// npm run -s rules -- plan 입력 [--when "여러 단계,돈"]              구성 계획 전
// npm run -s rules -- build 입력 --parts "Input,Select" [--when ..]  만들기 전
// npm run -s rules -- check <화면 폴더 또는 파일>                    만든 뒤 점검 목록. 실제로 쓴 부품을 코드에서 읽는다
// npm run -s rules -- show "검사"                                   이름으로 장 하나만 보기
// npm run -s rules -- lint                                         표시가 맞게 적혔는지

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = ["docs/PATTERNS.md", "docs/UX.md", "DESIGN.md", "docs/WRITING.md"];
const UI = path.join(ROOT, "src/components/ui");
const SCENES = ["기다림", "비어 있음", "실패", "이용 불가"];
const SITUATIONS = [...SCENES, "여러 단계", "위험한 행동", "돈", "계좌", "약관", "유의사항", "권한", "민감 정보", "더보기", "제스처", "움직임", "시간 제한", "회색 배경", "좌우 이동"];
const STAGES = ["고르기", "계획"];
// 어느 화면에나 있는 부품
const ALWAYS_PARTS = ["Top bar", "Button"];
const CHECKLIST = "Do's and Don'ts";

const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};
const norm = (s) => s.toLowerCase().replace(/[\s-]/g, "");
// 문서에서는 이름을 " · "로 늘어놓으므로 둘 다 받는다
const split = (s) => s.split(/,| · /).map((v) => v.trim()).filter(Boolean);
const TAG = /\s*<!-- 읽는 때: (.*?) -->/;

function parseTag(text) {
  const tag = {};
  for (const part of text.split(";").map((v) => v.trim())) {
    const [key, value] = part.split("=");
    tag[key.trim()] = value === undefined ? true : split(value);
  }
  return tag;
}

// 문서를 제목 단위로 나눈다. 표시가 없는 하위 제목은 위 제목의 표시를 물려받는다
function readDoc(file) {
  let text = fs.readFileSync(path.join(ROOT, file), "utf8");
  if (text.startsWith("---\n")) text = text.slice(text.indexOf("\n---\n", 4) + 5);
  const sections = [];
  const stack = [];
  let fence = false;
  let current = null;
  for (const raw of text.split("\n")) {
    if (/^\s*```/.test(raw)) fence = !fence;
    const heading = !fence && raw.match(/^(#{1,4}) (.+)$/);
    if (heading) {
      const level = heading[1].length;
      while (stack.length && stack.at(-1).level >= level) stack.pop();
      current = { file, level, title: heading[2], tags: [...(stack.at(-1)?.tags ?? [])], lines: [], inChecklist: stack.some((s) => s.title === CHECKLIST) || heading[2] === CHECKLIST };
      stack.push(current);
      sections.push(current);
      continue;
    }
    if (!current) continue;
    const only = raw.match(/^<!-- 읽는 때: (.*?) -->$/);
    if (only && !current.lines.some((l) => l.trim())) current.tags.push(parseTag(only[1]));
    else current.lines.push(raw);
  }
  return sections.filter((s) => s.level > 1);
}

const sections = DOCS.flatMap(readDoc);
const tableNames = (title) => {
  const lines = sections.find((s) => s.title === title)?.lines.filter((l) => l.startsWith("|")) ?? fail(`"${title}" 장을 찾을 수 없다`);
  return lines.slice(2).map((l) => l.split("|")[1].trim());
};
const SCREENS = tableNames("1. 화면 성격");
const PARTS = tableNames("MVP 컴포넌트 40개").flatMap((n) => n.split(/ · |, /));

// ---- 표시 확인
function tagErrors(tag, where) {
  const known = { 화면: SCREENS, 부품: PARTS, 상황: SITUATIONS, 단계: STAGES };
  return Object.entries(tag).flatMap(([key, values]) => {
    if (key === "시스템" || key === "자동") return [];
    if (!known[key] || values === true) return [`${where}: 모르는 표시 "${key}"`];
    return values.filter((v) => !known[key].includes(v)).map((v) => `${where}: ${key}에 없는 이름 "${v}"`);
  });
}
function lint() {
  const errors = [];
  for (const s of sections) {
    const where = `${s.file} "${s.title}"`;
    s.tags.forEach((t) => errors.push(...tagErrors(t, where)));
    for (const l of s.lines) {
      const m = l.match(TAG);
      if (m) errors.push(...tagErrors(parseTag(m[1]), `${where} — ${l.trim().slice(0, 30)}`));
      else if (l.includes("읽는 때:")) errors.push(`${where}: 표시 모양이 다르다 — ${l.trim().slice(0, 40)}`);
    }
  }
  return [...new Set(errors)];
}

// ---- 고르기
// 화면 · 부품 · 상황 가운데 하나라도 맞으면 읽는다. 셋 다 없으면 늘 읽는다
function matches(tag, ctx) {
  // 자동: npm run check:values가 대신 본다
  if (tag.시스템 || tag.자동) return false;
  const keys = ["화면", "부품", "상황"].filter((k) => tag[k]);
  if (!keys.length) return true;
  return keys.some((k) => {
    // 계획 전에는 부품이 정해지지 않았으므로 부품 표시만으로 빼지 않는다
    if (k === "부품" && !ctx.parts) return true;
    const have = { 화면: [ctx.screen], 부품: ctx.parts, 상황: ctx.when }[k];
    return tag[k].some((v) => have.includes(v));
  });
}
const stageOf = (s) => s.tags.findLast((t) => t.단계)?.단계[0] ?? "만들기";
const hasPart = (cell, parts) => PARTS.filter((p) => new RegExp(`(?<![A-Za-z])${p}(?![A-Za-z])`).test(cell)).some((p) => parts.includes(p));

function pickLines(section, ctx) {
  const out = [];
  let skipIndent = -1; // 빠진 줄 아래 딸린 줄도 함께 뺀다
  let blockOn = true; // "**Button**"처럼 부품 이름으로 시작하는 묶음
  let header = null;
  const lines = section.lines;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const indent = line.search(/\S/);
    if (skipIndent >= 0) {
      if (indent === -1) {
        out.push("");
        continue;
      }
      if (indent > skipIndent) continue;
      skipIndent = -1;
    }
    if (section.title === "컴포넌트별 사용 규칙") {
      const name = line.match(/^\*\*(.+)\*\*$/);
      if (name) blockOn = !ctx.parts || hasPart(name[1], ctx.parts);
      if (!blockOn) continue;
    }
    if (line.trim().startsWith("|")) {
      const first = line.split("|")[1].trim();
      if (/^\s*\|[\s|:-]+$/.test(lines[i + 1] ?? "") && header === null) header = first;
      else if (!/^-+$/.test(first)) {
        if (header === "화면 성격" && ctx.screen && SCREENS.includes(first) && first !== ctx.screen) continue;
        if (header === "컴포넌트" && ctx.parts && !hasPart(first, ctx.parts)) continue;
      }
    } else header = null;
    const m = line.match(TAG);
    if (m && !matches(parseTag(m[1]), ctx)) {
      skipIndent = indent;
      continue;
    }
    out.push(line.replace(TAG, ""));
  }
  // 제목 줄만 남은 표는 뺀다
  const cleaned = out.filter((l, i) => !(/^\s*\|/.test(l) && ((/^\s*\|[\s|:-]+$/.test(out[i + 1] ?? "") && !/^\s*\|/.test(out[i + 2] ?? "")) || (/^\s*\|[\s|:-]+$/.test(l) && !/^\s*\|/.test(out[i + 1] ?? "")))));
  return cleaned.join("\n").replace(/^---$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
}

function show(ctx, wanted) {
  const text = [];
  const left = [];
  let file = "";
  for (const s of sections) {
    if (ctx.mode === "check" ? !s.inChecklist : s.inChecklist) continue;
    if (!wanted(s)) continue;
    const hit = s.tags.every((t) => matches(t, ctx));
    const body = hit ? pickLines(s, ctx) : "";
    if (!hit && !s.tags.some((t) => t.시스템)) left.push(`${s.file} "${s.title}"`);
    if (!body) continue;
    if (file !== s.file) text.push(`\n# ${(file = s.file)}`);
    text.push(`\n## ${s.title}\n\n${body}`);
  }
  if (left.length) text.push(`\n# 이번에 뽑지 않은 장\n\n이 화면에 해당하는 것이 있으면 --when이나 --parts에 더해 다시 뽑는다\n\n${left.map((l) => `- ${l}`).join("\n")}`);
  return text.join("\n");
}

// ---- 화면 코드에서 실제로 쓴 부품 읽기
const partByFile = (name) => PARTS.filter((p) => norm(p) === norm(name) || norm(p) === norm(name).replace(/s$/, ""));
function importsOf(file, seen = new Set()) {
  if (seen.has(file)) return { parts: [], seen };
  seen.add(file);
  const code = fs.readFileSync(file, "utf8");
  const parts = [];
  for (const m of code.matchAll(/import\s+(?:type\s+)?([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
    if (m[2].startsWith("@/components/ui/")) {
      parts.push(...partByFile(path.basename(m[2])));
      // 한 파일에 부품이 둘 이상 있는 것(tooltip.tsx의 TooltipBubble 등)은 가져온 이름으로 찾는다
      for (const name of m[1].replace(/[{}]/g, "").split(",").map((v) => v.trim().split(/\s+as\s+/)[0])) parts.push(...partByFile(name));
    } else if (m[2].startsWith("./")) {
      const next = [".tsx", ".ts", "/index.tsx"].map((e) => path.resolve(path.dirname(file), m[2] + e)).find((f) => fs.existsSync(f));
      if (next) parts.push(...importsOf(next, seen).parts);
    }
  }
  return { parts, seen };
}
// Select를 쓰면 그 안의 Bottom sheet · List item 규칙도 필요하다
function withInner(parts) {
  const all = new Set([...ALWAYS_PARTS, ...parts]);
  for (const p of parts) {
    const file = fs.readdirSync(UI).find((f) => norm(path.parse(f).name) === norm(p));
    if (file) importsInner(path.join(UI, file)).forEach((v) => all.add(v));
  }
  return PARTS.filter((p) => all.has(p));
}
const importsInner = (file) => [...fs.readFileSync(file, "utf8").matchAll(/from\s+["'](?:\.\/|@\/components\/ui\/)([^"']+)["']/g)].flatMap((m) => partByFile(m[1])).filter((p) => !["Spinner", "Divider"].includes(p));

function newestFile(target) {
  if (fs.statSync(target).isFile()) return target;
  const versions = fs.readdirSync(target).filter((f) => /^v\d+-\d+\.tsx$/.test(f)).sort((a, b) => {
    const [x, y] = [a, b].map((f) => f.match(/\d+/g).map(Number));
    return x[0] - y[0] || x[1] - y[1];
  });
  return path.join(target, versions.at(-1) ?? "page.tsx");
}

// 화면 성격마다 만들어야 하는 상태 장면은 문서의 표에서 읽는다
function scenesOf(screen) {
  const lines = sections.find((s) => s.title === "3. 화면 성격별 상태 장면").lines.filter((l) => l.startsWith("|"));
  const head = lines[0].split("|").map((v) => v.trim());
  const row = lines.find((l) => l.split("|")[1].trim() === screen)?.split("|").map((v) => v.trim());
  // 기타는 표에 없어 장면 규칙을 모두 본다
  return row ? SCENES.filter((s) => row[head.indexOf(s)] !== "—") : SCENES;
}

// ---- 실행
const [command, target, ...rest] = process.argv.slice(2);
const option = (name) => {
  const i = rest.indexOf(`--${name}`);
  return i < 0 ? [] : split(rest[i + 1] ?? "");
};
const known = (values, list, what) => values.forEach((v) => list.includes(v) || fail(`${what}에 없는 이름이다: "${v}"\n쓸 수 있는 이름: ${list.join(", ")}`));

const problems = lint();
if (problems.length) fail(`규칙 문서의 표시를 고쳐야 한다\n${problems.join("\n")}`);
if (command === "lint") {
  console.log(`표시 확인: 어긋난 곳이 없다 (장 ${sections.length}개)`);
} else if (command === "show") {
  const hits = sections.filter((s) => target && s.title.includes(target));
  if (!hits.length) fail(`"${target}"이 들어간 장이 없다`);
  console.log(hits.map((s) => `# ${s.file} "${s.title}"\n${s.lines.map((l) => l.replace(TAG, "")).join("\n")}`).join("\n"));
} else if (command === "types") {
  console.log(show({ mode: "types", screen: null, parts: null, when: [] }, (s) => stageOf(s) === "고르기"));
} else if (command === "plan" || command === "build") {
  known([target], SCREENS, "화면 성격");
  const when = option("when");
  known(when, SITUATIONS, "상황");
  const ctx = { mode: command, screen: target, parts: null, when: [...scenesOf(target), ...when] };
  if (command === "build") {
    const names = option("parts").map((v) => PARTS.find((p) => norm(p) === norm(v)) ?? v);
    if (!names.length) fail("--parts에 구성 계획의 컴포넌트를 적는다");
    known(names, PARTS, "부품");
    ctx.parts = withInner(names);
  }
  console.log(`화면 성격: ${target} · 상황: ${ctx.when.join(", ") || "없음"}${ctx.parts ? ` · 부품: ${ctx.parts.join(", ")}` : ""}`);
  console.log(show(ctx, (s) => stageOf(s) === (command === "plan" ? "계획" : "만들기")));
} else if (command === "check") {
  if (!target || !fs.existsSync(target)) fail("점검할 화면 폴더나 파일을 적는다");
  const { parts, seen } = importsOf(path.resolve(newestFile(path.resolve(target))));
  const page = fs.statSync(target).isDirectory() ? path.join(target, "page.tsx") : target;
  const code = [...seen, path.resolve(page)].map((f) => fs.readFileSync(f, "utf8")).join("\n");
  const screen = option("screen")[0] ?? code.match(/화면 성격:\s*([^\n(·*]+)/)?.[1].trim();
  if (!screen) fail('화면 성격을 알 수 없다. page.tsx 위 주석에 "화면 성격: 입력"처럼 적거나 --screen으로 넘긴다');
  known([screen], SCREENS, "화면 성격");
  const noted = split(code.match(/^\s*(?:\/\/|\*)?\s*상황:\s*([^\n*]+)/m)?.[1] ?? "").filter((v) => v !== "없음");
  const when = [...new Set([...noted, ...option("when")])];
  known(when, SITUATIONS, "상황");
  const ctx = { mode: "check", screen, parts: withInner(parts), when: [...scenesOf(screen), ...when] };
  const text = show(ctx, () => true);
  console.log(`화면 성격: ${screen} · 상황: ${ctx.when.join(", ") || "없음"} · 코드에서 찾은 부품: ${ctx.parts.join(", ")} · 점검 항목 ${(text.match(/- \[ \]/g) ?? []).length}개`);
  console.log(text);
} else fail("types · plan · build · check · show · lint 가운데 하나를 적는다. 쓰는 법은 이 파일 맨 위에 있다");
