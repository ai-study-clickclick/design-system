// RateTable(임시): 금리정보 시트의 표. MVP 38개에 표(Table)가 없어 사용자에게 묻고 새로 만들었다(docs/BRIEF.md "없는 컴포넌트가 필요할 때")
// 디자인이 확정되면 시스템 관리자에게 추가를 요청하고 그 컴포넌트로 바꾼다
// 머리 줄 bg.neutral-weak · label-md, 칸 사이 · 줄 사이 stroke.neutral-weak 선, 바깥 radius.md
import { cn } from "@/components/ui/cn";

export type RateTableRow = { label: string; value: string; emphasis?: boolean };

export function RateTable({ head, rows, className }: { head: [string, string]; rows: RateTableRow[]; className?: string }) {
  return (
    <table className={cn("w-full border-separate border-spacing-0 overflow-hidden rounded-md border border-neutral-weak", className)}>
      <thead className="bg-neutral-weak text-label-md text-neutral">
        <tr>
          <th scope="col" className="px-12 py-10 text-left">{head[0]}</th>
          <th scope="col" className="border-l border-neutral-weak px-12 py-10 text-right">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className={cn(r.emphasis ? "text-label-md text-neutral" : "text-body-md text-neutral")}>
            <td className="border-t border-neutral-weak px-12 py-10 text-left break-keep">{r.label}</td>
            <td className="border-t border-l border-neutral-weak px-12 py-10 text-right whitespace-nowrap">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
