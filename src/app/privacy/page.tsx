import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { SITE } from "@/config/site";
import {
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  formatDate,
  type PrivacyBlock,
} from "@/content/privacy";

// 메타데이터는 얕게 병합된다 — alternates를 다시 지정하지 않으면 레이아웃의
// canonical(홈)을 물려받아 이 페이지가 홈의 중복으로 취급된다.
export const metadata: Metadata = {
  title: `개인정보처리방침 | ${SITE.name} ${SITE.branch}`,
  description: `${SITE.name} ${SITE.branch} 홈페이지 개인정보처리방침`,
  alternates: { canonical: "/privacy" },
};

// 한글은 어절 단위로 줄바꿈하고(break-keep), 메일 주소처럼 긴 영문은 어디서든
// 끊어 375px에서도 가로 스크롤이 생기지 않게 한다.
const WRAP = "break-keep [overflow-wrap:anywhere]";

function Block({ block }: { block: PrivacyBlock }) {
  if (block.kind === "text") {
    return <p className={`m-0 ${WRAP}`}>{block.text}</p>;
  }
  if (block.kind === "list") {
    return (
      <ul className={`m-0 flex list-disc flex-col gap-1.5 pl-5 ${WRAP}`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  // 표에는 overflow-wrap:anywhere를 걸지 않는다 — 걸면 칸의 최소 폭이 글자 하나로
  // 줄어 첫 칸이 "솔라피/주식회/사"처럼 단어 중간에서 끊긴다. 대신 넘칠 때는
  // 표만 가로 스크롤되게 감싼다(페이지 전체 가로 스크롤 방지).
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13.5px] break-keep">
        <thead>
          <tr>
            {block.head.map((h) => (
              <th
                key={h}
                scope="col"
                className="border border-ink/14 bg-page-alt px-3 py-2 text-left font-bold text-ink"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td
                  key={i}
                  className="border border-ink/14 px-3 py-2 align-top"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-ink/10 bg-page">
        <div className="mx-auto flex h-nav max-w-[760px] items-center px-5">
          <Link
            href="/"
            className="-mx-2 px-2 py-3 text-[15px] font-extrabold tracking-[-0.03em] text-ink"
          >
            ← {SITE.name}
          </Link>
        </div>
      </header>

      <main className="flex-1 bg-page px-5 py-14 text-ink dk:py-20">
        <article className="mx-auto max-w-[760px]">
          <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.035em] dk:text-[34px]">
            개인정보처리방침
          </h1>
          <p className="mt-3 mb-0 text-[13px] text-ink-mute">
            시행일 {formatDate(PRIVACY_EFFECTIVE_DATE)}
          </p>

          <div className="mt-10 flex flex-col gap-11 text-[14.5px] leading-[1.85] text-ink-soft">
            <p className={`m-0 ${WRAP}`}>{PRIVACY_INTRO}</p>

            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.title} className="flex flex-col gap-3.5">
                <h2
                  className={`m-0 text-[17px] font-bold tracking-[-0.02em] text-ink ${WRAP}`}
                >
                  {section.title}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
