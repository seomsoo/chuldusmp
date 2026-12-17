"use client";

import { useEffect } from "react";
import { SITE } from "@/config/site";
import { track } from "@/lib/analytics";

/**
 * 전화·카카오톡 링크 클릭을 전환 이벤트로 보낸다 (click_phone / click_kakao).
 * GA4와 메타 픽셀 양쪽으로 간다 — 픽셀 쪽 이름은 lib/analytics.ts의 PIXEL_EVENTS.
 *
 * 링크가 퀵메뉴·상담 섹션·푸터에 흩어져 있어서 링크마다 핸들러를 달지 않고
 * 문서에 한 번 위임한다 — 새 자리에 링크를 추가해도 href만 같으면 자동으로
 * 잡히고, 서버 컴포넌트(FloatingCTA 등)를 클라이언트로 바꿀 필요도 없다.
 *
 * 인스타·유튜브 같은 외부 링크는 GA4 향상된 측정의 outbound click이 이미
 * 잡는다. tel:은 외부 도메인이 아니라서 거기서 빠지므로 여기서 따로 잡는다.
 */
export default function ContactTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const href = e.target.closest("a[href]")?.getAttribute("href");
      if (!href) return;
      if (href.startsWith("tel:")) track("click_phone");
      else if (SITE.links.kakao && href === SITE.links.kakao)
        track("click_kakao");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
