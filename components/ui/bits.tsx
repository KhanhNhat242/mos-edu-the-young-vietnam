import type { ReactNode } from "react";
import { nw } from "@/lib/format";
import { Buddy } from "./art";
import { Icon, type IconName } from "./icon";

const NOTE = {
  info: { box: "bg-mist/55 text-brand", icon: "info" },
  warn: { box: "bg-warn-soft text-warn", icon: "warn" },
  ok: { box: "bg-ok-soft text-ok", icon: "check" },
  bad: { box: "bg-bad-soft text-bad-ink", icon: "warn" },
} as const;

export function Note({ tone = "info", title, children, live }: { tone?: keyof typeof NOTE; title?: string; children: ReactNode; live?: boolean }) {
  return (
    <div role={live ? "alert" : undefined} className={`flex gap-3 rounded-lg px-4 py-3.5 text-[0.9375rem] leading-relaxed ${NOTE[tone].box}`}>
      <Icon name={NOTE[tone].icon} className="mt-0.5 size-5" />
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        {typeof children === "string" ? <p>{nw(children)}</p> : children}
      </div>
    </div>
  );
}

const TAG = {
  blue: { box: "bg-mist text-brand", icon: "calendar" },
  green: { box: "bg-ok-soft text-ok", icon: "check" },
  amber: { box: "bg-warn-soft text-warn", icon: "clock" },
  red: { box: "bg-bad-soft text-bad-ink", icon: "close" },
  gray: { box: "bg-neutral-soft text-muted", icon: "minus" },
} as const;

/** Nhãn trạng thái: luôn có chữ và biểu tượng, không chỉ dựa vào màu. */
export function Tag({ tone = "blue", icon = TAG[tone].icon, children }: { tone?: keyof typeof TAG; icon?: IconName; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-sm font-semibold ${TAG[tone].box}`}><Icon name={icon} className="size-3.5" />{children}</span>;
}

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`card p-5 sm:p-7 ${className}`}>{children}</div>;
}

export function EmptyState({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-xl bg-ice px-6 py-12 text-center">
      <Buddy waving={false} className="h-32" />
      <p className="text-lg font-semibold">{nw(text)}</p>
      {children}
    </div>
  );
}

/** Danh sách nhãn - giá trị. */
export function Facts({ items, stacked = false }: { items: { label: string; value: ReactNode }[]; stacked?: boolean }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 text-[0.9375rem]">
      {items.map((item) => (
        <div key={item.label} className={stacked ? "" : "grid gap-x-4 sm:grid-cols-[11rem_1fr]"}>
          <dt className="text-muted">{item.label}</dt>
          <dd className="min-w-0 break-words font-medium">{typeof item.value === "string" ? nw(item.value) : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BulletList({ items, icon = "check" }: { items: string[]; icon?: IconName }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Icon name={icon} className="mt-1 size-4.5 text-bright" />
          <span className="min-w-0">{nw(item)}</span>
        </li>
      ))}
    </ul>
  );
}

export function MapLink({ url }: { url: string }) {
  if (!url) return <span className="text-sm text-muted">[Link Google Maps]</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-1.5 whitespace-nowrap font-semibold text-bright hover:underline">
      <Icon name="pin" className="size-4" />
      Xem bản đồ
    </a>
  );
}

export function PageTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-7 lg:mb-9">
      <h1 className="title">{nw(title)}</h1>
      {text && <p className="mt-2 max-w-[48rem] text-muted lg:text-lg">{nw(text)}</p>}
    </div>
  );
}
