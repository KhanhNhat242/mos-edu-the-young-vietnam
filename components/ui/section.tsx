import type { ReactNode } from "react";
import { nw } from "@/lib/format";

/** Khoảng đệm dọc theo định mức thiết kế (mobile / desktop). */
const PADDING = {
  sm: "py-12 lg:py-[4.5rem]",
  md: "py-14 lg:py-[5.5rem]",
  lg: "py-[3.75rem] lg:py-24",
  xl: "py-16 lg:py-[6.5rem]",
};

/** Hai nền phẳng xen kẽ, chênh nhau rất nhẹ nên các khối vẫn nối liền. */
const TONES = {
  white: "bg-white",
  ice: "bg-ice",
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
    <div className={`mx-auto mb-8 max-w-[56rem] text-center lg:mb-12 ${className}`}>
      <h2 className="title">
        {title}{accent && <> {nw(accent)}</>}
      </h2>
      {text && <p className="mx-auto mt-3 max-w-[44rem] text-base text-muted lg:text-lg">{nw(text)}</p>}
    </div>
  );
}
