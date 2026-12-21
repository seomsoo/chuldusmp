import { SITE } from "@/config/site";
import { SERVICES } from "@/content/services";
import { CAREERS, FOUNDER } from "@/content/founder";
import { CEO_IMAGES } from "@/content/images";
import { pick } from "@/content/media";

/**
 * 업체 구조화 데이터(JSON-LD) 빌더.
 *
 * layout.tsx에 인라인으로 있던 것을 옮겼다 — 시술 카탈로그·대표 원장이 붙으면서
 * layout이 읽기 어려워졌기 때문이다. 렌더는 여전히 layout이 한다.
 *
 * 여기 들어가는 값은 전부 **화면에 이미 보이는 내용**이어야 한다.
 * 구글 구조화 데이터 지침이 "보이지 않는 내용의 마크업"을 금지하고,
 * 걸리면 사이트 전체가 리치결과 자격을 잃는다.
 */

/** 스키마에 넣을 절대 URL. 경로는 슬래시로 시작한다고 가정한다. */
const abs = (path: string) => `${SITE.domain}${path}`;

/**
 * 구글 검색 결과 썸네일로 추천하는 사진 — 지점 섹션 본점 카드의 대표 상반신 컷.
 * 화면에 실제로 보이는 사진이어야 한다(위 지침). 본점 카드 사진을 바꾸면 여기도 맞출 것.
 *
 * og:image(로고)는 카톡 공유 미리보기용으로 그대로 두고, 구글에는 여기서 따로 알린다
 * (2026-12-21 결정). 로고처럼 글자 박힌 이미지를 추천하면 구글이 추천을 무시하고
 * 본문 사진을 임의로 고른다 — 그래서 검색 결과에 지점 원장 사진이 썸네일로 떴었다.
 */
const THUMBNAIL = pick(CEO_IMAGES, "ceo-portrait-04");

export function buildSiteJsonLd() {
  // 도메인·전화가 채워지기 전(스켈레톤 상태)에는 구조화 데이터를 렌더하지 않는다.
  if (!SITE.domain || !SITE.phone) return null;

  const business = {
    // LocalBusiness의 하위 타입 — 업종을 구체화하면 로컬 검색 분류에 유리하다.
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE.domain}/#business`,
    name: `${SITE.name} ${SITE.branch}`,
    image: abs(THUMBNAIL.src),
    url: SITE.domain,
    telephone: SITE.phone,
    priceRange: "₩₩",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      // 우편번호는 아직 미정 — 빈 문자열을 내보내면 구조화 데이터가 지저분해진다.
      ...(SITE.address.postalCode
        ? { postalCode: SITE.address.postalCode }
        : {}),
      addressCountry: "KR",
    },
    ...(SITE.geo.lat && SITE.geo.lng
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: SITE.geo.lat,
            longitude: SITE.geo.lng,
          },
        }
      : {}),
    ...(SITE.hours.opens
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: SITE.hours.opens,
            closes: SITE.hours.closes,
          },
        }
      : {}),
    // 시술 목록 — Services 섹션의 탭에 그대로 보이는 내용이다.
    // intro 탭(00 소개)은 시술이 아니므로 뺀다.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "두피문신(SMP) 시술",
      itemListElement: SERVICES.filter((s) => !s.intro).map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.desc,
        },
      })),
    },
    // 대표 원장 — 경력은 Founder 섹션에 전부 렌더되고 있다.
    // name은 마케팅 활동명(ownerDisplay와 같은 값)을 쓴다. 실명(SITE.owner)은
    // 푸터 사업자 정보 표기 전용이라 여기 끌어오지 않는다.
    founder: {
      "@type": "Person",
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      description: FOUNDER.tagline,
      image: abs(FOUNDER.portrait.src),
      knowsAbout: ["두피문신", "SMP", "헤어라인 디자인", "두피 흉터 커버"],
      // CAREERS에는 직위(지회장·부회장·특임강사)와 심사 이력이 섞여 있어
      // 딱 맞는 타입이 없다. 전문가 지위를 담기엔 hasCredential이 가장 무난하다.
      hasCredential: CAREERS.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c,
      })),
    },
    sameAs: [
      SITE.links.instagram,
      SITE.links.instagramWork,
      SITE.links.kakao,
      SITE.links.naverMap,
      SITE.links.youtube,
    ].filter(Boolean),
    ...(SITE.links.naverMap ? { hasMap: SITE.links.naverMap } : {}),
  };

  // 페이지 대표 이미지 — 구글 문서가 미리보기 이미지를 추천하는 방법으로 첫째로 드는 자리다.
  // mainEntity로 업체를 가리켜, 업체 image(같은 사진)도 함께 대표 이미지 신호가 된다.
  const webpage = {
    "@type": "WebPage",
    "@id": `${SITE.domain}/#webpage`,
    url: SITE.domain,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: abs(THUMBNAIL.src),
      width: THUMBNAIL.width,
      height: THUMBNAIL.height,
    },
    mainEntity: { "@id": business["@id"] },
  };

  return { "@context": "https://schema.org", "@graph": [webpage, business] };
}
