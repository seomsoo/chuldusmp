import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 16.0부터 기본이 [75]뿐이다 — 90은 지점 섹션 대표 프로필(인물 디테일)용.
    qualities: [75, 90],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  // Vercel은 public/ 파일을 `max-age=0, must-revalidate`로 내보낸다(기본값).
  // 해시가 붙는 _next/static만 1년 캐시를 받고 public/은 매 요청 재검증이다.
  // 그래서 히어로 배경 영상이 loop 한 바퀴마다 다시 받아졌다 —
  // 실측으로 한 번 방문에 brand.mp4가 6번 요청됐다(2026-08-19).
  // 유입 대부분이 인스타 인앱 브라우저(LTE)라 요금뿐 아니라 이탈에도 직결된다.
  //
  // ⚠️ 캐시 키가 파일명이다. 여기 걸린 경로의 파일을 **같은 이름으로 교체하면
  //    기존 방문자에게는 옛 파일이 계속 나간다.** 반드시 파일명을 바꿔 교체할 것.
  async headers() {
    return [
      {
        // 영상은 용량이 크고 거의 안 바뀐다 — 최대로 잡는다.
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // 이미지는 대표 요청으로 교체가 잦다. immutable을 빼고 30일로 둬서
        // 파일명을 그대로 둔 실수가 한 달 안에 스스로 풀리게 한다.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;
