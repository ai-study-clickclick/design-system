// 임시 채움 아이콘: 아래를 가리키는 채운 삼각형(▾). 고르기 표시에 쓴다
// 채움 아이콘 모음(src/components/icons/fill/)에 없어 이 화면 폴더에만 그렸다. 디자인이 정해지면 시스템 관리자에게 모음에 추가를 요청한다
// Lucide 선 굵기 2 · 둥근 모서리를 그대로 두고 안을 채웠다(DESIGN.md 아이콘 채움 규칙)
export function CaretDownFill(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" {...props}>
      <path d="M6 9h12l-6 7z" />
    </svg>
  );
}
