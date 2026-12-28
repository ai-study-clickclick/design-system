import { useId } from "react";

// TriangleAlertFill(이 화면 안에서만, 검토 전): Lucide triangle-alert의 채움 모양. 공용 채움 모음에 없어 DESIGN.md "아이콘 채움 규칙"대로 그렸다
// 삼각형 면만 채우고 느낌표는 원본과 같은 굵기(2)로 비운다. 검토가 끝나면 src/components/icons/fill/triangle-alert.svg로 옮긴다
export function TriangleAlertFill(props: React.ComponentProps<"svg">) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="#fff" />
        <path d="M12 9v4m0 4h.01" fill="none" stroke="#000" />
      </mask>
      <path
        mask={`url(#${id})`}
        fill="currentColor"
        stroke="currentColor"
        d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
      />
    </svg>
  );
}
