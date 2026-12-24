"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AppTile, Buddy, CertificateArt, ScoreScreen, Tile } from "@/components/ui/art";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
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

const DARK_PILL = "bg-linear-to-br from-deep to-[#0c51c4] px-[0.22em] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]";
const BIG = "block text-[clamp(2rem,min(12.2vw,8svh),5.750rem)] lg:text-[clamp(3rem,min(6.7vw,11.5svh),6.25rem)] font-bold leading-[1.2] tracking-[-0.035em]";
const FADE = "bg-linear-to-r from-[#8fc0ff] to-white bg-clip-text text-transparent";

const buddyPill = (
  <InlinePill className="w-[1.9em] bg-white">
    <Buddy className="h-[1.32em] -translate-y-[0.14em]" />
  </InlinePill>
);

const SLIDES: { key: string; label: string; text: ReactNode; left: ReactNode; right: ReactNode }[] = [
  {
    key: "ky-nang",
    label: "Tập trung đào tạo kỹ năng mềm",
    text: (
      <span className={BIG}>
        <span className="block"><span className={FADE}>Tập trung</span><InlinePill className={DARK_PILL}><Tile icon="chat" tone="yellow" className="text-[0.62em]" /><Tile icon="users" tone="blue" className="text-[0.62em]" /></InlinePill></span>
        <span className="block">{buddyPill}đào tạo</span>
        <span className="block">kỹ năng mềm</span>
      </span>
    ),
    left: <><AppTile app="excel" className="w-28 -rotate-12" /><Tile icon="bulb" tone="yellow" className="ml-20 mt-10 rotate-6 text-[4.75rem]" /></>,
    right: <><Tile icon="heart" tone="orange" className="ml-4 rotate-12 text-[4.75rem]" /><AppTile app="powerpoint" className="ml-16 mt-10 w-28 rotate-6" /></>,
  },
  {
    key: "chat-luong",
    label: "Kiên định theo đuổi chất lượng đào tạo cao",
    text: (
      <span className={BIG}>
        <span className="block"><span className={FADE}>Kiên định</span><InlinePill className={DARK_PILL}><Tile icon="target" tone="orange" className="text-[0.62em]" /><Tile icon="award" tone="yellow" className="text-[0.62em]" /></InlinePill></span>
        <span className="block">theo đuổi <br className="lg:hidden" />chất lượng</span>
        <span className="block"><span className="max-md:hidden">{buddyPill}</span>đào tạo cao</span>
      </span>
    ),
    left: <div className="w-64 -rotate-8 overflow-hidden rounded-2xl border-4 border-white/90 shadow-float"><ScoreScreen className="block w-full" /></div>,
    right: <CertificateArt className="w-52 rotate-8 drop-shadow-2xl" />,
  },
  {
    key: "cong-dong",
    label: "Xây dựng nhiều dự án cộng đồng để tạo cơ hội tiếp cận giáo dục bình đẳng, xóa bỏ rào cản chi phí trong giáo dục",
    text: (
      <>
        <span className={BIG}>
          <span className="block"><span className={FADE}>Xây dựng</span><InlinePill className={DARK_PILL}><Tile icon="globe" tone="blue" className="text-[0.62em]" /><Tile icon="heart" tone="orange" className="text-[0.62em]" /></InlinePill></span>
          <span className="block">nhiều dự án <br className="lg:hidden" />cộng đồng</span>
        </span>
        <span className="mx-auto mt-[1.8svh] block max-w-[25em] text-balance text-[clamp(1.0625rem,min(2.6vw,3.6svh),1.9rem)] font-medium leading-normal text-mist">
          {nw("để tạo cơ hội tiếp cận giáo dục bình đẳng, xóa bỏ rào cản chi phí trong giáo dục")}
        </span>
      </>
    ),
    left: <><Tile icon="book" tone="green" className="-rotate-12 text-[6rem]" /><Tile icon="star" tone="yellow" className="ml-24 mt-8 rotate-12 text-[4.5rem]" /></>,
    right: <><AppTile app="word" className="ml-8 w-24 rotate-12 max-md:hidden" /><Buddy className="mt-6 w-44" /></>,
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

  const go = (step: number) => setActive((index) => (index + step + SLIDES.length) % SLIDES.length);
  const arrow = "grid size-12 place-items-center rounded-xl bg-white/95 text-brand transition hover:bg-mist lg:absolute lg:top-1/2 lg:size-14 lg:-translate-y-1/2";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Giới thiệu Trung tâm"
      className="relative isolate flex h-svh min-h-[33rem] flex-col overflow-hidden rounded-b-[1.75rem] bg-[linear-gradient(180deg,var(--brand)_0%,#1450bd_45%,var(--brand-bright)_100%)] text-white lg:rounded-b-[2.5rem]"
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      {/* Vòng sóng bo tròn lan ra từ nút kêu gọi */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {[1, 2, 3, 4, 5, 6, 7].map((ring) => (
          <div key={ring} className="absolute left-1/2 top-[83%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4d9bff]/11" style={{ width: `calc(22rem + ${ring * 12}vw)`, height: `calc(4.500rem + ${ring * 12}vw)` }} />
        ))}
      </div>

      <div className="flex min-h-0 flex-1 transition-transform duration-[1200ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
        {SLIDES.map((slide, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <div key={slide.key} role="group" aria-roledescription="slide" aria-label={`${index + 1} trên ${SLIDES.length}`} inert={index !== active} className="relative grid w-full shrink-0 place-items-center px-5 pt-20 text-center lg:pt-24">
              <div aria-hidden="true" className="absolute left-[6%] top-[15%] origin-top-left scale-[0.58] md:scale-75 xl:left-[5.5%] xl:top-[22%] xl:scale-100 [@media(max-height:42rem)]:hidden"><div className="deco-float">{slide.left}</div></div>
              <div aria-hidden="true" className="absolute bottom-[3%] right-[6%] origin-bottom-right scale-[0.58] md:scale-75 xl:bottom-auto xl:right-[5.5%] xl:top-[70%] xl:origin-center xl:scale-100 [@media(max-height:42rem)]:hidden"><div className="deco-float [animation-delay:-4s]">{slide.right}</div></div>
              <Heading aria-label={slide.label} className="relative">{slide.text}</Heading>
            </div>
          );
        })}
      </div>

      <div className="relative flex flex-col items-center gap-[2.6svh] px-5 pb-[4.5svh] pt-[2.5svh]">
        <ButtonLink href="/dao-tao-mos" variant="light" className="min-h-14 px-8 text-[1.0625rem] font-bold shadow-[0_0_0_0.5rem_rgb(255_255_255/0.14),0_1.25rem_2.5rem_-1rem_rgb(6_26_74/0.8)] sm:px-11">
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
          <button type="button" aria-label={playing ? "Dừng tự chuyển" : "Tự chuyển slogan"} onClick={() => setPlaying((value) => !value)} className="grid size-10 place-items-center rounded-full text-white/85 hover:bg-white/15 hover:text-white">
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
