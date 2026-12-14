import fs from "node:fs";
import path from "node:path";

// 채움 아이콘 모음(src/components/icons/fill)을 읽는다. 폴더에 SVG를 넣고 README 표에 한 줄 더하면 이 페이지에 자동으로 나온다
const dir = path.join(process.cwd(), "src/components/icons/fill");

export type PoolIcon = {
  /** 표시 이름(PascalCase). Lucide에 없는 변형은 파일 이름에서 만든다 */
  name: string;
  /** Lucide 이름(PascalCase). 선 아이콘을 Lucide에서 가져올 때 쓴다 */
  lucide: string;
  label: string;
  solid?: string;
  line?: string;
};

export const pascal = (kebab: string) => kebab.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const read = (file: string) => fs.readFileSync(path.join(dir, file), "utf8").trim();

// README 표 한 줄: | Lucide 이름 | 쓰임 | 파일 |
export function readPool(): PoolIcon[] {
  const rows = fs.readFileSync(path.join(dir, "README.md"), "utf8").split("\n").filter((l) => /^\|\s*[a-z]/.test(l));
  return rows.map((row) => {
    const [first, label, files] = row.split("|").slice(1, 4).map((c) => c.trim());
    const lucideKebab = first.split(/[\s(]/)[0];
    const names = [...files.matchAll(/`([^`]+\.svg)`/g)].map((m) => m[1]);
    const solidFile = names.find((n) => !n.endsWith("-line.svg"));
    const lineFile = names.find((n) => n.endsWith("-line.svg"));
    return {
      name: pascal((solidFile ?? lucideKebab + ".svg").replace(".svg", "")),
      lucide: pascal(lucideKebab),
      label,
      solid: solidFile && fs.existsSync(path.join(dir, solidFile)) ? read(solidFile) : undefined,
      line: lineFile && fs.existsSync(path.join(dir, lineFile)) ? read(lineFile) : undefined,
    };
  });
}

// 같은 채움 아이콘이 한 페이지에 두 번 나오면 mask id가 겹친다. 자리마다 id 앞에 붙임말을 달아 나눈다
export const scopeIds = (svg: string, prefix: string) => svg.replaceAll('id="', `id="${prefix}-`).replaceAll("url(#", `url(#${prefix}-`);
