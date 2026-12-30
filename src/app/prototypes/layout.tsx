import type { Metadata, Viewport } from "next";

// 프로토타입 영역만: 휴대폰 안전 영역까지 화면을 쓰고, iPhone "홈 화면에 추가"로 열면 주소창 없이 앱처럼 뜨게 한다
export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  appleWebApp: { capable: true, title: "딸깍", statusBarStyle: "default" },
  other: { "apple-mobile-web-app-capable": "yes" },
};

export default function PrototypesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
