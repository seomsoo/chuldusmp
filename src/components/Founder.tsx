"use client";

import { useState } from "react";
import Image from "next/image";
import { FOUNDER, CAREERS, POSTERS } from "@/content/founder";
import { CAREER_VIDEOS } from "@/content/videos";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Lightbox, { useLightbox } from "@/components/ui/Lightbox";
import VideoLightbox from "@/components/ui/VideoLightbox";
import Marquee from "@/components/ui/Marquee";
import DragMarquee from "@/components/ui/DragMarquee";
import Shot from "@/components/Shot";
import VideoCard from "@/components/VideoCard";

export default function Founder() {
  const { lightbox, open, close, navigate } = useLightbox();
  const [videoOpen, setVideoOpen] = useState<number | null>(null);

  return (
    <section id="about" className="bg-page">
      <div className="split grid items-stretch dk:grid-cols-2">
        {/* 모바일: 원본 4:5 비율 그대로 전체 폭 — 잘리지 않는다.
            모바일 높이는 width/height 고유 크기에서 나온다(fill + aspect-ratio 금지) —
            구형 iOS WebKit이 aspect-ratio: var(…)를 무시해 컨테이너가 0으로 접히는
            실기기 사고가 있었다(2026-07-29). 데스크톱만 클래스로 fill을 재현한다.
            데스크톱: contain — 사진 전체(전신)가 그대로 보여야 한다(대표 요청,
            2026-11-10. cover로 채웠더니 다리가 잘려 상체만 보인다고 반려됨).
            현재 사진(portrait-05)은 배경이 어두운 차콜 그라데이션(#202224~#656364)이라
            contain의 좌우 여백을 단색으로 채우면 경계가 드러난다. 그래서 같은 사진을
            cover + 블러로 뒤에 깔아 여백이 사진 배경의 연장처럼 보이게 한다.
            같은 src·sizes라 브라우저가 한 번만 받는다(추가 전송 없음).
            로딩 중 배경은 사진 상단 톤에 맞춘다. */}
        <div className="relative overflow-hidden bg-[#2a2c2e] dk:min-h-[760px]">
          <Image
            src={FOUNDER.portrait.src}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="hidden scale-110 object-cover blur-2xl dk:block"
          />
          <Image
            src={FOUNDER.portrait.src}
            alt={FOUNDER.portrait.alt}
            width={FOUNDER.portrait.width}
            height={FOUNDER.portrait.height}
            sizes="(max-width: 900px) 100vw, 50vw"
            className="h-auto w-full dk:absolute dk:inset-0 dk:h-full dk:w-full dk:object-contain dk:object-top"
          />
        </div>

        {/* 모바일은 바로 위가 대표 사진이라 위쪽을 바짝 붙인다(pt-10) —
            104px를 그대로 두면 사진과 FOUNDER 사이가 뚝 끊긴다. */}
        <ScrollReveal className="flex flex-col justify-center px-5 pt-10 pb-section dk:px-16 dk:py-[104px]">
          <span className="text-[10px] font-bold tracking-[0.34em] text-steel-500">
            FOUNDER
          </span>
          <h2 className="mt-4 mb-0 text-[clamp(32px,4.6vw,54px)] leading-[1.16] font-extrabold tracking-[-0.035em]">
            {FOUNDER.name}
          </h2>
          <p className="mt-3.5 mb-0 text-[14.5px] leading-[1.7] text-ink-soft">
            {FOUNDER.role}
            <br />
            {FOUNDER.tagline}
          </p>

          <ul className="mt-9 mb-0 flex list-none flex-col border-t border-ink/18 p-0">
            {CAREERS.map((c) => (
              <li
                key={c}
                className="border-b border-ink/12 py-3.5 text-[14px] leading-[1.6] tracking-[-0.015em] text-ink"
              >
                {c}
              </li>
            ))}
          </ul>

          <p className="mt-[26px] mb-0 text-[11px] font-semibold tracking-[0.14em] text-steel-500">
            {FOUNDER.regions}
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal className="bg-page px-5 pb-section dk:px-10 dk:pb-[110px]">
        <div className="mx-auto max-w-[1240px]">
          <p className="mt-0 mb-[18px] text-[10px] md:pt-6 font-bold tracking-[0.3em] text-steel-500">
            INTERNATIONAL ACTIVITY
          </p>
          {/* 리뷰 마퀴와 한 쌍 — 단 방향을 뒤집는다(reverse). 인접한 두 섹션이
              같은 방향으로 흐르면 같은 트릭의 반복으로 읽힌다. 15장 × ~276px라
              한 바퀴가 길어서 리뷰(70s)보다 느긋한 90s. */}
          <Marquee reverse durationSec={90} className="mx-[calc(50%-50vw)]">
            {POSTERS.map((p, i) => (
              <figure
                key={p.src}
                onClick={() => open(POSTERS, i)}
                className="m-0 mr-4 shrink-0 cursor-zoom-in"
              >
                {/* 폭이 아니라 높이를 고정한다(미술관 레일식) — 포스터·현장사진의
                    비율이 제각각이라 폭 고정이면 아랫단이 들쭉날쭉해진다.
                    크롭으로 통일하지 않는 이유: 인쇄된 문구가 잘린다. */}
                <div
                  style={{ aspectRatio: `${p.width} / ${p.height}` }}
                  className="h-[280px] dk:h-[340px]"
                >
                  <Shot
                    media={p}
                    sizes="(max-width: 900px) 80vw, 520px"
                    className="border border-ink/16"
                  />
                </div>
                <figcaption className="mt-2.5 text-[11.5px] text-ink-mute">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </Marquee>

          {/* 대외활동 영상 줄 (대표 요청, 2026-08-04) — 위 포스터 줄과 함께
              "사진 한 줄 / 영상 한 줄" 2단 구성이다(영상 두 줄 안은 사진까지
              세 줄이 돼 어지럽다고 반려됨). 카드 높이를 포스터 줄(280/340px)과
              맞추고 방향은 반대(왼쪽)로 엇갈린다. 별도 헤더는 두지 않는다 —
              INTERNATIONAL ACTIVITY 라벨이 두 줄을 함께 묶는다(대표 확인,
              2026-08-04). 무음 미리보기, 누르면 확대 뷰에서 소리 재생.
              웹 사본은 540p다(videos.ts 주석 참고). */}
          <DragMarquee
            label="대외활동 영상"
            speed={26}
            className="mx-[calc(50%-50vw)] mt-10"
          >
            {CAREER_VIDEOS.map((v, i) => (
              <VideoCard
                key={v.src}
                video={v}
                suspended={videoOpen !== null}
                onOpen={() => setVideoOpen(i)}
                className="mr-4 w-[158px] border-ink/16 bg-ink/5 dk:w-[191px]"
              />
            ))}
          </DragMarquee>
        </div>
      </ScrollReveal>

      <Lightbox lightbox={lightbox} onClose={close} onNavigate={navigate} />
      <VideoLightbox
        videos={CAREER_VIDEOS}
        index={videoOpen}
        onClose={() => setVideoOpen(null)}
        onNavigate={(dir) =>
          setVideoOpen((prev) =>
            prev === null
              ? null
              : (prev + dir + CAREER_VIDEOS.length) % CAREER_VIDEOS.length,
          )
        }
      />
    </section>
  );
}
