import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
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
            <article className={`stack-card flex min-h-[31rem] flex-col gap-5 overflow-hidden p-5 sm:p-8 lg:grid lg:h-[min(36rem,calc(100svh-9rem))] lg:min-h-[26rem] lg:grid-cols-2 lg:gap-10 ${dark ? "panel shadow-float lg:p-12" : "rounded-[1.75rem] bg-linear-to-br from-[#e9eef8] to-[#cfe3ff] p-3! shadow-soft lg:rounded-[2.500rem] lg:p-4!"}`}>
              <div className={`flex flex-col ${dark ? "" : "rounded-[1.350rem] bg-white p-6 lg:rounded-[2rem] lg:p-11"}`}>
                <p aria-hidden="true" className={`font-bold leading-none ${dark ? "text-[clamp(2.500rem,6vw,4.750rem)] text-white/18" : "text-lg text-bright"}`}>
                  {dark ? `0${index + 1}` : `Điểm riêng biệt 0${index + 1}`}
                </p>
                <div className="mt-4 lg:mt-auto">
                  <h3 className="text-[clamp(1.500rem,2.700vw,2.250rem)]">{item.title}</h3>
                  <p className={`mt-3 max-w-[34rem] lg:text-lg ${dark ? "text-mist" : "text-muted"}`}>{nw(item.text)}</p>
                  <Link href={item.href} className={`mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline ${dark ? "text-white" : "text-bright"}`}>
                    Tìm hiểu thêm <Icon name="arrow" className="size-4.5" />
                  </Link>
                </div>
              </div>
              <div className={`grid min-h-[13rem] flex-1 place-items-center overflow-hidden rounded-[1.350rem] p-3 lg:min-h-0 lg:rounded-[2rem] lg:p-6 ${dark ? "bg-white/12" : ""}`}>{item.art}</div>
            </article>
          </div>
        </li>
      ))}
    </ol>
  );
}
