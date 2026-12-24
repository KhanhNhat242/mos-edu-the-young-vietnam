import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { nw } from "@/lib/format";

export type StackItem = { title: string; text: string; href: string; art: ReactNode };

/** Ba thẻ lật trang từ dưới lên khi cuộn (H4 nền tối, M2 nền sáng). */
export function StackCards({ items, tone }: { items: StackItem[]; tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <ol className="stack grid gap-6 lg:gap-8">
      {items.map((item, index) => (
        <li key={item.title} className="stack-item" style={{ "--i": index } as CSSProperties}>
          <div className="stack-flip">
            <article className={`stack-card flex min-h-[31rem] flex-col gap-5 overflow-hidden p-5 sm:p-8 lg:grid lg:h-[min(36rem,calc(100svh-9rem))] lg:min-h-[26rem] lg:grid-cols-2 lg:gap-10 ${dark ? "panel on-dark lg:p-12" : "rounded-2xl border border-line bg-white p-3! lg:rounded-[1.250rem] lg:p-4!"}`}>
              <div className={`flex flex-col ${dark ? "" : "p-6 lg:p-11"}`}>
                <p aria-hidden="true" className={`text-lg font-semibold leading-none tabular-nums ${dark ? "min-h-10 text-mist lg:min-h-0" : "text-brand"}`}>
                  {index + 1}/{items.length}
                </p>
                <div className="mt-4 lg:mt-auto">
                  <h3 className="text-[clamp(1.500rem,2.700vw,2.250rem)]">{item.title}</h3>
                  <p className={`mt-3 max-w-[34rem] lg:text-lg ${dark ? "text-mist" : "text-muted"}`}>{nw(item.text)}</p>
                  <Link href={item.href} className={`mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-[0.35em] hover:decoration-2 ${dark ? "text-white" : "text-bright"}`}>
                    Tìm hiểu thêm
                  </Link>
                </div>
              </div>
              <div className={`grid min-h-[13rem] flex-1 place-items-center overflow-hidden rounded-xl p-3 lg:min-h-0 lg:p-6 ${dark ? "bg-deep" : "bg-mist"}`}>{item.art}</div>
            </article>
          </div>
        </li>
      ))}
    </ol>
  );
}
