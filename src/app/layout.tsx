import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import Script from "next/script";
import { SITE } from "@/config/site";
import { buildBusinessJsonLd } from "@/lib/structured-data";
import "./globals.css";

// 영문 디스플레이용. 대문자 전용 콘덴스드 서체라 브랜드 표기에만 쓴다(본문 금지).
// 구글 폰트에 400 웨이트 하나뿐이라 굵기는 조절할 수 없다 — 무게감은 크기로 준다.
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas-neue",
});

// 선두의 지역 키워드는 로컬 검색 노출용이다 — 뒤쪽 "두피문신"과 겹쳐 보여도
// 의도된 중복이니 정리하지 말 것 (2026-08-19 대표 지시).
const TITLE = `강남두피문신 | ${SITE.name} ${SITE.branch} | 두피문신 SMP 전문`;
// 지역 키워드("강남", 역명)를 넣는다 — "강남 두피문신" 류 로컬 검색 대응.
// 검색 결과에서 잘리지 않게 ~155자 안쪽을 유지할 것.
const DESCRIPTION =
  "모근 하나 크기의 점을 두피에 하나씩 새기는 두피문신(SMP). 헤어라인·가르마·정수리·삭발 스타일·흉터 커버까지 두상에 맞춰 작업합니다. 강남 압구정로데오역 도보 5분, 상담은 무료입니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  ...(SITE.domain
    ? {
        metadataBase: new URL(SITE.domain),
        alternates: { canonical: SITE.domain },
        openGraph: {
          title: TITLE,
          description: DESCRIPTION,
          type: "website",
          url: SITE.domain,
          locale: "ko_KR",
          siteName: SITE.name,
          images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
        },
        // 제목·설명·이미지는 openGraph에서 상속된다 — 카드 타입만 지정.
        twitter: { card: "summary_large_image" },
      }
    : {}),
  verification: {
    ...(SITE.verification.google ? { google: SITE.verification.google } : {}),
    ...(SITE.verification.naver
      ? { other: { "naver-site-verification": SITE.verification.naver } }
      : {}),
  },
};

const businessJsonLd = buildBusinessJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={bebasNeue.variable}>
      <head>
        {/* 구조화 데이터는 실행 코드가 아니라 데이터다. next/script를 쓰면 정적 HTML에
            ld+json 태그로 박히지 않고 스크립트 로더 큐에 실려 나가므로, Next 공식 권장대로
            네이티브 <script>로 렌더한다. `<`는 XSS 방지용으로 이스케이프한다. */}
        {businessJsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        ) : null}
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-hidden">
        {children}
        {SITE.analytics.ga4Id ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE.analytics.ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.analytics.ga4Id}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
