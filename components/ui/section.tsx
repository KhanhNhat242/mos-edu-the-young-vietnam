import type { ReactNode } from "react";
import { nw } from "@/lib/format";
import { Reveal } from "./reveal";

/** Khoảng đệm dọc theo định mức thiết kế (mobile / desktop). */
const PADDING = {
  sm: "py-12 lg:py-[4.5rem]",
  md: "py-14 lg:py-[5.5rem]",
  lg: "py-[3.75rem] lg:py-24",
  xl: "py-16 lg:py-[6.5rem]",
};

/** Nền chuyển màu mềm ở hai mép để các section nối liền nhau. */
const TONES = {
  white: "bg-white",
  ice: "bg-[linear-gradient(180deg,#fff_0,var(--ice)_7rem,var(--ice)_calc(100%-7rem),#fff_100%)]",
};

export function Section({ id, pad = "lg", tone = "white", className = "", label, children }: { id?: string; pad?: keyof typeof PADDING; tone?: keyof typeof TONES; className?: string; label?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label} className={`${PADDING[pad]} ${TONES[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({ title, accent, text, className = "" }: { title: string; accent?: string; text?: string; className?: string }) {
  return (
    <Reveal className={`mx-auto mb-8 max-w-[56rem] text-center lg:mb-12 ${className}`}>
      <h2 className="title">
        {accent ? <>{title} <em>{nw(accent)}</em></> : nw(title)}
      </h2>
      {text && <p className="mx-auto mt-3 max-w-[44rem] text-base text-muted lg:text-lg">{nw(text)}</p>}
    </Reveal>
  );
}
