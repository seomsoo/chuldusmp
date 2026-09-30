// GA4 이벤트 전송. layout.tsx가 SITE.analytics.ga4Ids의 모든 속성에 config를
// 걸어두므로 send_to 없이 보내면 전 속성에 수집된다.
//
// gtag가 없으면(ID 미설정·광고차단·로드 전) 조용히 무시하고, 어떤 경우에도
// throw하지 않는다 — 상담 폼은 발송 성공 직후 이걸 부르는데, 여기서 예외가
// 새면 이미 접수된 문의가 "실패"로 보여 중복 접수를 부른다.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params?: Record<string, string>) {
  try {
    window.gtag?.("event", event, params);
  } catch {
    // 추적 실패는 사용자 흐름에 영향을 주지 않는다.
  }
}
