import Link from "next/link";
import { Fragment } from "react";
import { Card } from "@/components/ui/card";
import { getScreenLink } from "../screens";

// 평가 기록(evals/*.md)을 보이는 데 필요한 만큼만 그린다: 제목 · 문단 · 목록(한 단계 들여쓰기) · 표 · 코드 블록 · 굵게 · 코드 · 링크
// 표(임시): 표가 디자인 시스템에 없어 사이트에서만 Card 안에 그린다
// HTML은 해석하지 않고 글자 그대로 보인다
const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https?:[^)\s]+\)|https?:\/\/[^\s|)<>`]+)/;
const LINK = "break-all text-neutral underline underline-offset-2";

function inline(text: string): React.ReactNode {
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-neutral">{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) {
      const code = part.slice(1, -1);
      const box = "rounded-xs bg-neutral-weak px-4 text-neutral";
      // 화면 이름은 링크로 보인다. 다른 브랜치에 있는 화면은 그 미리보기 주소를 새 탭으로 연다
      const link = /^\/prototypes\/\d{6}-[a-z0-9-]+$/.test(code) ? getScreenLink(code.slice("/prototypes/".length)) : undefined;
      if (link) return <Link key={i} href={link} target={link.startsWith("/") ? undefined : "_blank"} className={`${box} underline underline-offset-2`}>{code}</Link>;
      return <code key={i} className={`${box} break-words`}>{code}</code>;
    }
    const named = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    return (
      <a key={i} href={named?.[2] ?? part} target="_blank" rel="noreferrer" className={LINK}>{named?.[1] ?? part}</a>
    );
  });
}

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export default function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const out: React.ReactNode[] = [];
  let i = 0;
  const take = (test: (line: string) => boolean) => {
    const from = i;
    while (i < lines.length && test(lines[i])) i++;
    return lines.slice(from, i);
  };

  while (i < lines.length) {
    const line = lines[i];
    const key = i;
    const heading = line.match(/^(#{1,6}) (.+)$/);
    if (!line.trim()) i++;
    else if (/^---+$/.test(line.trim())) {
      out.push(<hr key={key} className="my-32 border-neutral-weak" />);
      i++;
    } else if (heading) {
      const Tag = heading[1].length <= 2 ? "h2" : "h3";
      out.push(<Tag key={key} className={Tag === "h2" ? "mt-48 text-title-sm text-neutral first:mt-0" : "mt-32 text-label-base text-neutral"}>{inline(heading[2])}</Tag>);
      i++;
    } else if (line.startsWith("```")) {
      i++;
      const code = take((l) => !l.startsWith("```"));
      i++;
      out.push(<pre key={key} className="mt-12 overflow-x-auto rounded-md bg-neutral-muted p-16 text-body-sm">{code.join("\n")}</pre>);
    } else if (line.startsWith("|")) {
      const [head, , ...body] = take((l) => l.startsWith("|")).map(cells);
      out.push(
        <Card key={key} className="mt-12 block overflow-x-auto p-0">
          <table className="w-full text-left text-body-sm" style={{ minWidth: head.length * 140 }}>
            <thead className="bg-neutral-muted text-label-sm text-neutral-muted">
              <tr>{head.map((c, n) => <th key={n} className="px-12 py-10">{inline(c)}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-neutral-weak">
              {body.map((row, r) => (
                <tr key={r} className="align-top">{row.map((c, n) => <td key={n} className="min-w-40 px-12 py-10">{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </Card>,
      );
    } else if (/^\s*([-*]|\d+\.) /.test(line)) {
      out.push(
        <ul key={key} className="mt-12 space-y-8">
          {take((l) => /^\s*([-*]|\d+\.) /.test(l)).map((l, n) => {
            const [, space, mark, text] = l.match(/^(\s*)([-*]|\d+\.) (.*)$/)!;
            return (
              <li key={n} className={`flex gap-8 ${space ? "pl-20" : ""}`}>
                <span aria-hidden={mark === "-" || mark === "*"}>{/\d/.test(mark) ? mark : "·"}</span>
                <span className="min-w-0 flex-1 break-words">{inline(text)}</span>
              </li>
            );
          })}
        </ul>,
      );
    } else {
      const text = take((l) => !!l.trim() && !/^(#{1,6} |\||```|\s*([-*]|\d+\.) )/.test(l));
      if (text.length === 0) i++;
      else out.push(<p key={key} className="mt-12 break-words">{inline(text.map((t) => t.replace(/^> ?/, "")).join(" "))}</p>);
    }
  }
  return <div className="text-body-md text-neutral-muted">{out}</div>;
}
