// 채운 삼각형. 좌우에 이동 화살표가 있는 고르기 글자(예: "12월") 옆 표시에만 쓴다. 그 밖의 드롭다운 표시는 Lucide ChevronDown
// 모양 원본은 fill/caret-down.svg(Lucide에 없는 아이콘이라 직접 그림)
export function CaretDown(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6.92 9L17.08 9A0.7 0.7 0 0 1 17.61 10.16L12.53 16.08A0.7 0.7 0 0 1 11.47 16.08L6.39 10.16A0.7 0.7 0 0 1 6.92 9z" />
    </svg>
  );
}
