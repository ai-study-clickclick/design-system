// 화면 · 컴포넌트 코드가 토큰과 컴포넌트에 연결돼 있는지 검사한다
// 실행: npm run check:values [파일 또는 폴더 ...] (없으면 사이트 · 프로토타입 · 컴포넌트 전체)
// 규칙: docs/CONVENTIONS.md "디자인 토큰"의 코드에서 쓰기 · docs/BRIEF.md "없는 컴포넌트가 필요할 때"
//
// 잡는 것
// 1. 직접 쓴 색: "#ff6600" · rgb() 등
// 2. 직접 쓴 값: 대괄호 값(p-[13px]) · style의 숫자와 px · 쓰임새 이름을 거치지 않은 기본 색표(--palette-*)
// 3. 없는 토큰: CSS가 만들어지지 않는 클래스(p-3 · bg-orange-600 · 오타)
// 4. 새로 만든 부품: 화면과 사이트에서 <button> 등을 직접 쓴 곳. 그 부품 위 주석에 "임시"가 있으면 통과한다
// 사이트 틀(메뉴 · 화면 틀 · 라이브러리)은 PC 가이드가 없어 1 ~ 3은 보지 않고 4만 본다

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GLOBALS = path.join(ROOT, "src/app/globals.css");
const DEFAULT_TARGETS = ["src/app", "src/components/ui"];
const RAW_ELEMENTS = new Set(["button", "input", "select", "textarea"]);

const COLOR = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab)\(/i;
const WHOLE_COLOR = /^(?:#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})|(?:rgba?|hsla?|oklch|oklab)\(.*\))$/i;
const LENGTH = /^-?(?:\d*\.)?\d+(?:px|rem|em)$/;

// Tailwind가 실제로 쓰는 설정(globals.css)을 그대로 읽어, 클래스가 CSS를 만드는지 물어본다
async function loadTailwind() {
  const fromPostcss = createRequire(createRequire(import.meta.url).resolve("@tailwindcss/postcss"));
  const mod = await import(pathToFileURL(fromPostcss.resolve("@tailwindcss/node")).href);
  const load = mod.__unstable__loadDesignSystem ?? mod.default?.__unstable__loadDesignSystem;
  if (!load) throw new Error("Tailwind 판이 바뀌어 클래스를 확인할 수 없다. scripts/check-values.mjs의 loadTailwind를 고친다");
  return load(fs.readFileSync(GLOBALS, "utf8"), { base: path.dirname(GLOBALS) });
}

// globals.css에 직접 만든 클래스는 있는 것으로 본다
const ownClasses = new Set([...fs.readFileSync(GLOBALS, "utf8").matchAll(/\.([a-z][\w-]*)/gi)].map((m) => m[1]));
const isMarker = (c) => /^(?:group|peer)(?:\/[\w-]+)?$/.test(c) || ownClasses.has(c);

// "hover:[&_svg]:size-18" → "size-18"
function withoutVariants(cls) {
  let depth = 0;
  let start = 0;
  for (let i = 0; i < cls.length; i++) {
    if ("[(".includes(cls[i])) depth++;
    else if ("])".includes(cls[i])) depth--;
    else if (cls[i] === ":" && depth === 0) start = i + 1;
  }
  return cls.slice(start);
}

function checkClass(cls, tailwind, text) {
  const name = withoutVariants(cls);
  const bracket = name.match(/\[(.*)\]/)?.[1];
  if (bracket !== undefined && (/\d/.test(bracket) || COLOR.test(bracket))) return "직접 쓴 값";
  if (name.includes("--palette-")) return "기본 색표를 바로 씀";
  // 같은 파일에서 ".이름"으로 가리키는 표시용 클래스(달력의 ds-range-start)는 스타일이 없어도 된다
  if (!isMarker(cls) && !text.includes(`.${cls}`) && !tailwind.candidatesToCss([cls])[0]) return "없는 토큰";
  return null;
}

function checkFile(file, tailwind) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  const text = fs.readFileSync(file, "utf8");
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const isScreen = /(?:^|\/)prototypes\/\d{6}-/.test(rel);
  const isApp = rel.startsWith("src/app/");
  // 앱 화면을 그리는 배치(하단 고정 영역 등)는 사이트 틀이 아니라 값도 본다
  const isLayout = /prototypes\/(?:bottom-fixed|image-slot|scroll-header)\.tsx$/.test(rel);
  const isSite = isApp && !isScreen && !isLayout;
  const found = [];
  const add = (node, kind, what) =>
    (isSite && kind !== "새로 만든 부품") ||
    found.push({ rel, line: source.getLineAndCharacterOfPosition(node.getStart()).line + 1, kind, what });

  // 이 코드가 들어 있는 부품(파일 맨 바깥 선언) 위 주석에 "임시"가 있는지
  function isTemporary(node) {
    let top = node;
    while (top.parent && !ts.isSourceFile(top.parent)) top = top.parent;
    const comments = ts.getLeadingCommentRanges(text, top.getFullStart()) ?? [];
    return comments.some((c) => text.slice(c.pos, c.end).includes("임시"));
  }

  function visit(node, area) {
    let next = area;
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText();
      if (/className$/i.test(name)) next = "class";
      else if (name === "style") next = "style";
    } else if (ts.isCallExpression(node)) {
      const callee = node.expression.getText();
      if (/^(?:cn|clsx|cva)$/.test(callee)) next = "class";
      else if (area === "class") next = null;
    } else if (ts.isElementAccessExpression(node) && area === "class") {
      return; // 값을 고르는 이름이라 클래스가 아니다(COLORS[variant ?? "primary"])
    } else if (ts.isPropertyAssignment(node) && area === "class") {
      const name = node.name.getText();
      if (name === "defaultVariants") return;
      if (name === "compoundVariants") next = "compound";
    } else if (ts.isPropertyAssignment(node) && area === "compound" && /^class(?:Name)?$/.test(node.name.getText())) {
      next = "class";
    }

    // 비교하는 값(size === "md")은 클래스가 아니다
    const compared =
      node.parent && ts.isBinaryExpression(node.parent) && /^[!=]==?$/.test(node.parent.operatorToken.getText());
    const isText =
      ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node);

    if (isText && !compared) {
      if (area === "class") {
        for (const cls of node.text.split(/\s+/).filter(Boolean)) {
          const kind = checkClass(cls, tailwind, text);
          if (kind) add(node, kind, cls);
        }
      } else if (area === "style" ? COLOR.test(node.text) || LENGTH.test(node.text) : WHOLE_COLOR.test(node.text)) {
        add(node, COLOR.test(node.text) ? "직접 쓴 색" : "직접 쓴 값", node.text);
      }
    }
    if (area === "style" && ts.isPropertyAssignment(node)) {
      const value = node.initializer;
      if (ts.isNumericLiteral(value) && Number(value.text) !== 0 && !/^(?:opacity|zIndex|flex|flexGrow|flexShrink|order)$/.test(node.name.getText()))
        add(node, "직접 쓴 값", node.getText());
    }
    if (isApp && (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))) {
      const tag = node.tagName.getText();
      if (RAW_ELEMENTS.has(tag) && !isTemporary(node)) add(node, "새로 만든 부품", `<${tag}>`);
    }
    ts.forEachChild(node, (child) => visit(child, next));
  }
  visit(source, null);
  return found;
}

function listFiles(target) {
  const full = path.resolve(ROOT, target);
  if (!fs.existsSync(full)) throw new Error(`없는 경로다: ${target}`);
  if (fs.statSync(full).isFile()) return [full];
  return fs
    .readdirSync(full, { recursive: true })
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => path.join(full, f));
}

const HOW = {
  "직접 쓴 색": "색은 토큰 클래스로 쓴다(bg-brand-solid 등)",
  "직접 쓴 값": "간격 · 크기 · 라운드는 토큰 클래스로 쓴다(p-16 등)",
  "기본 색표를 바로 씀": "쓰임새 이름을 쓴다(bg-neutral-weak 등)",
  "없는 토큰": "DESIGN.md에 없는 이름이라 스타일이 빠진다. 있는 토큰으로 바꾼다",
  "새로 만든 부품": '있는 컴포넌트를 쓴다. 묻고 새로 만들기로 했으면 부품 위 주석에 "이름(임시): 이유"를 적는다',
};

const args = process.argv.slice(2);
const files = [...new Set((args.length ? args : DEFAULT_TARGETS).flatMap(listFiles))];
const tailwind = await loadTailwind();
const found = files.flatMap((f) => checkFile(f, tailwind));

for (const [kind, how] of Object.entries(HOW)) {
  const items = found.filter((f) => f.kind === kind);
  if (!items.length) continue;
  console.log(`\n${kind} ${items.length}곳. ${how}`);
  for (const { rel, line, what } of items) console.log(`  ${rel}:${line}  ${what}`);
}
console.log(found.length ? `\n모두 ${found.length}곳을 고쳐야 한다` : `파일 ${files.length}개, 어긋난 곳 없음`);
process.exit(found.length ? 1 : 0);
