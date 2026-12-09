import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 내 컴퓨터 미리보기(npm run dev) 왼쪽 아래 Next.js 표시를 숨긴다. 배포 주소에는 원래 나오지 않는다
  devIndicators: false,
};

export default nextConfig;
