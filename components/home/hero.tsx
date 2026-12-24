"use client";

import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { Buddy, CertificateArt, ClassroomArt, ScoreScreen } from "@/components/ui/art";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Scene } from "@/components/ui/scene";
import { nw } from "@/lib/format";
import { site } from "@/lib/site";

const SLIDE_MS = 8000;

/** Viên thuốc chứa hình, đặt giữa dòng chữ lớn như mẫu H1. */
function InlinePill({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <span aria-hidden="true" className={`mx-[0.12em] inline-flex h-[0.86em] items-center justify-center gap-[0.12em] rounded-full align-[-0.12em] ${className}`}>
      {children}
    </span>
  );
}

const BIG = "block text-[clamp(2rem,min(12.2vw,8svh),5.750rem)] lg:text-[clamp(3rem,min(6.7vw,11.5svh),6.25rem)] font-bold leading-[1.2] tracking-[-0.035em]";

const buddyPill = (
  <InlinePill className="w-[1.9em] bg-white">
    <Buddy className="h-[1.04em] -translate-y-[0.07em]" />
  </InlinePill>
);

const SLIDES: { key: string; label: string; text: ReactNode; left: ReactNode; right: ReactNode }[] = [
  {
    key: "ky-nang",
    label: "Tập trung đào tạo kỹ năng mềm",
    text: (
      <span className={BIG}>
        <span className="block">Tập trung</span>
        <span className="block">{buddyPill}đào tạo</span>
        <span className="block">kỹ năng mềm</span>
      </span>
    ),
    left: <ClassroomArt className="w-60" />,
    right: <Scene kind="apps" className="w-52" />,
  },
  {
    key: "chat-luong",
    label: "Kiên định theo đuổi chất lượng đào tạo cao",
    text: (
      <span className={BIG}>
        <span className="block">Kiên định</span>
        <span className="block">theo đuổi <br className="lg:hidden" />chất lượng</span>
        <span className="block"><span className="max-md:hidden">{buddyPill}</span>đào tạo cao</span>
      </span>
    ),
    left: <ScoreScreen className="block w-52 rounded-md" />,
    right: <CertificateArt className="mt-5 w-44" />,
  },
  {
    key: "cong-dong",
    label: "Xây dựng nhiều dự án cộng đồng để tạo cơ hội tiếp cận giáo dục bình đẳng, xóa bỏ rào cản chi phí trong giáo dục",
    text: (
      <>
        <span className={BIG}>
          <span className="block">Xây dựng</span>
          <span className="block">nhiều dự án <br className="lg:hidden" />cộng đồng</span>
        </span>
        <span className="mx-auto mt-[1.8svh] block max-w-[25em] text-balance text-[clamp(1.0625rem,min(2.6vw,3.6svh),1.9rem)] font-medium leading-normal text-mist">
          {nw("để tạo cơ hội tiếp cận giáo dục bình đẳng, xóa bỏ rào cản chi phí trong giáo dục")}
        </span>
      </>
    ),
    left: <Scene kind="papers" className="w-40" />,
    right: <Buddy className="w-48" />,
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const running = playing && !hold;

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((index) => (index + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, running]);

  // Dừng khi rê chuột lên slogan hoặc cụm nút. Không tính cả khối vì hero chiếm trọn màn hình.
  const hover = { onPointerEnter: (event: PointerEvent) => { if (event.pointerType === "mouse") setHold(true); }, onPointerLeave: () => setHold(false) };

  const go = (step: number) => setActive((index) => (index + step + SLIDES.length) % SLIDES.length);
  const arrow = "grid size-12 place-items-center rounded-xl border border-white/45 text-white transition-colors hover:border-white hover:bg-white hover:text-brand lg:absolute lg:top-1/2 lg:size-14 lg:-translate-y-1/2";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Giới thiệu Trung tâm"
      className="on-dark relative isolate flex h-svh min-h-[33rem] flex-col overflow-hidden bg-brand text-white"
      onFocus={(event) => { if (event.target.matches(":focus-visible")) setHold(true); }}
      onBlur={() => setHold(false)}
    >
      <div className="flex min-h-0 flex-1 transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
        {SLIDES.map((slide, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <div key={slide.key} role="group" aria-roledescription="slide" aria-label={`${index + 1} trên ${SLIDES.length}`} inert={index !== active} className="relative grid w-full shrink-0 place-items-center px-5 pt-20 text-center lg:pt-24">
              <div aria-hidden="true" className="absolute left-[6%] top-[15%] origin-top-left scale-[0.58] md:scale-75 xl:left-[5.5%] xl:top-[22%] xl:scale-100 [@media(max-height:42rem)]:hidden">{slide.left}</div>
              <div aria-hidden="true" className="absolute bottom-[3%] right-[6%] origin-bottom-right scale-[0.58] md:scale-75 xl:bottom-auto xl:right-[5.5%] xl:top-[70%] xl:origin-center xl:scale-100 [@media(max-height:42rem)]:hidden">{slide.right}</div>
              <Heading aria-label={slide.label} className="relative" {...hover}>{slide.text}</Heading>
            </div>
          );
        })}
      </div>

      <div {...hover} className="relative flex flex-col items-center gap-[2.6svh] px-5 pb-[4.5svh] pt-[2.5svh]">
        <ButtonLink href="/dao-tao-mos" variant="light" className="min-h-14 px-8 text-[1.0625rem] font-bold sm:px-11">
          Bùng nổ cùng {site.name}
        </ButtonLink>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Slogan trước" onClick={() => go(-1)} className={`${arrow} lg:hidden`}><Icon name="left" /></button>
          {SLIDES.map((slide, index) => (
            <button key={slide.key} type="button" aria-label={`Xem slogan ${index + 1}`} aria-current={index === active} onClick={() => setActive(index)} className="group grid h-8 w-12 place-items-center lg:w-16">
              <span className="block h-1 w-full overflow-hidden rounded-full bg-white/35 group-hover:bg-white/60">
                {index === active && (
                  <span key={`${active}-${running}`} className="block h-full origin-left bg-white motion-reduce:animate-none!" style={running ? { animation: `slide-progress ${SLIDE_MS}ms linear both` } : undefined} />
                )}
              </span>
            </button>
          ))}
          <button type="button" aria-label={playing ? "Dừng tự chuyển" : "Tự chuyển slogan"} onClick={() => setPlaying((value) => !value)} className="grid size-10 place-items-center rounded-full text-white hover:bg-white/15">
            <Icon name={playing ? "pause" : "play"} className="size-4.5" />
          </button>
          <button type="button" aria-label="Slogan sau" onClick={() => go(1)} className={`${arrow} lg:hidden`}><Icon name="right" /></button>
        </div>
      </div>

      <button type="button" aria-label="Slogan trước" onClick={() => go(-1)} className={`${arrow} hidden! left-6 lg:grid! xl:left-8`}><Icon name="left" /></button>
      <button type="button" aria-label="Slogan sau" onClick={() => go(1)} className={`${arrow} hidden! right-6 lg:grid! xl:right-8`}><Icon name="right" /></button>
    </section>
  );
}
