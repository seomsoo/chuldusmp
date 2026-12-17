import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { PRIVACY_EFFECTIVE_DATE } from "@/content/privacy";

// 콘텐츠를 실제로 고칠 때 손으로 올린다.
// new Date()를 쓰면 콘텐츠가 그대로여도 배포할 때마다 "수정됨"으로 잡혀
// 크롤러에게 거짓 신호를 보낸다.
const LAST_MODIFIED = "2026-08-19";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE.domain) return [];
  return [
    {
      url: SITE.domain,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.domain}/privacy`,
      lastModified: PRIVACY_EFFECTIVE_DATE,
      changeFrequency: "yearly",
      priority: 0.1,
    },
  ];
}
