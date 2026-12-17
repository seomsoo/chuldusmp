// 전환 이벤트 전송 — GA4와 메타 픽셀에 한 번에 보낸다.
//
// GA4: layout.tsx가 SITE.analytics.ga4Ids의 모든 속성에 config를 걸어두므로
// send_to 없이 보내면 전 속성에 수집된다.
// 메타 픽셀: PIXEL_EVENTS에 있는 이벤트만 메타 이름으로 바꿔 보낸다.
//
// 스크립트가 없으면(ID 미설정·광고차단·로드 전) 조용히 무시하고, 어떤 경우에도
// throw하지 않는다 — 상담 폼은 발송 성공 직후 이걸 부르는데, 여기서 예외가
// 새면 이미 접수된 문의가 "실패"로 보여 중복 접수를 부른다.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// 우리 이벤트 이름 → 메타 픽셀 호출. 이름은 광고 측 설치 요청서(2026-12-18)를 따른다.
// 광고 관리자의 전환 설정이 이 이름을 보고 있으므로 바꾸려면 광고 측과 먼저 맞출 것.
//
// 메타로는 파라미터를 보내지 않는다. 상담 폼 입력값(희망 시술 등)은 GA·메타
// 어디로도 보내지 않는다 — 처리방침 8항에 그렇게 고지돼 있다(content/privacy.ts).
const PIXEL_EVENTS: Record<string, ["track" | "trackCustom", string]> = {
  // 요청서는 "상담 신청 버튼 클릭 시"였지만, 클릭이 아니라 접수 성공 시점에 보낸다.
  // 입력 오류·발송 실패까지 Lead로 세면 메타가 잘못된 신호로 광고를 최적화한다.
  generate_lead: ["track", "Lead"],
  click_kakao: ["track", "Contact"],
  click_phone: ["trackCustom", "PhoneClick"],
};

export function track(event: string, params?: Record<string, string>) {
  // 한쪽이 실패해도 다른 쪽은 보내도록 따로 감싼다.
  try {
    window.gtag?.("event", event, params);
  } catch {
    // 추적 실패는 사용자 흐름에 영향을 주지 않는다.
  }
  try {
    const pixel = PIXEL_EVENTS[event];
    if (pixel) window.fbq?.(pixel[0], pixel[1]);
  } catch {
    // 위와 같다.
  }
}
