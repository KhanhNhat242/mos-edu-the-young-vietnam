import type { ReactNode } from "react";
import { formatVnd, nw } from "@/lib/format";

export type PanelLine = { key: string; title: string; note?: string; amount: number; onDetail?: () => void };
type Policy = { title: string; items: string[]; tone?: "warn" };

/** Cột tóm tắt đơn, dùng chung cho form đăng ký và ba trang thanh toán. */
export function OrderPanel({ title, contactTitle = "Thông tin cá nhân", contact, linesTitle, place, lines, emptyText, policies = [], discounts, subtotalLabel, total, totalLabel = "Tổng", children }: {
  title: string;
  contactTitle?: string;
  contact?: { label: string; value: string }[];
  linesTitle: string;
  place?: string;
  lines: PanelLine[];
  emptyText?: string;
  policies?: Policy[];
  discounts?: { label: string; amount: number }[];
  subtotalLabel?: string;
  total: number | null;
  totalLabel?: string;
  children?: ReactNode;
}) {
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const discount = discounts?.reduce((sum, item) => sum + item.amount, 0) ?? 0;
  const block = "border-t border-dashed border-[#c9d6e9] pt-4";
  return (
    <aside aria-label={title} className="grid gap-4 rounded-[1.500rem] border border-line bg-white p-5 shadow-soft sm:p-7">
      <h2 className="text-xl">{title}</h2>
      <div className={block}>
        <h3 className="mb-2.5 text-base">{contactTitle}</h3>
        {contact ? (
          <dl className="grid gap-1.5 text-[0.9375rem]">
            {contact.map((item) => (
              <div key={item.label} className="flex justify-between gap-4">
                <dt className="shrink-0 text-muted">{item.label}</dt>
                <dd className="min-w-0 break-words text-right font-medium">{item.value || <span className="font-normal text-muted">Chưa điền</span>}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-[0.9375rem] text-muted">{nw("Bản demo không lưu thông tin cá nhân sau khi tải lại trang.")}</p>
        )}
      </div>
      <div className={block}>
        <h3 className="mb-2.5 text-base">{linesTitle}</h3>
        {place && <p className="mb-3 text-[0.9375rem] text-muted">{nw(place)}</p>}
        {lines.length === 0 && <p className="text-[0.9375rem] text-muted">{nw(emptyText ?? "")}</p>}
        <ul className="grid gap-3.5" aria-live="polite">
          {lines.map((line) => (
            <li key={line.key}>
              <div className="flex justify-between gap-4 font-semibold">
                <span className="min-w-0">{line.title}</span>
                {line.amount > 0 && <span className="whitespace-nowrap tabular-nums">{formatVnd(line.amount)}</span>}
              </div>
              <div className="flex items-start justify-between gap-4 text-[0.9375rem]">
                <span className="min-w-0 text-muted">{line.note}</span>
                {line.onDetail && <button type="button" onClick={line.onDetail} className="-my-1.5 min-h-9 whitespace-nowrap font-semibold text-bright hover:underline">Xem chi tiết</button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      {policies.map((policy) => (
        <div key={policy.title} className={policy.tone === "warn" ? "rounded-xl bg-warn-soft px-4 py-3 text-warn" : block}>
          <h3 className="mb-1.5 text-base">{policy.title}</h3>
          <ul className="grid gap-1.5 text-[0.9375rem]">
            {policy.items.map((item) => <li key={item}>{nw(item)}</li>)}
          </ul>
        </div>
      ))}
      {discounts && (
        <div className="rounded-xl bg-ok-soft px-4 py-3 text-[0.9375rem]">
          <h3 className="mb-1.5 text-base">Khuyến mãi</h3>
          {discounts.length === 0 ? <p className="text-muted">{nw("Chưa có ưu đãi áp dụng")}</p> : (
            <ul className="grid gap-1.5">
              {discounts.map((item, index) => (
                <li key={`${item.label}-${index}`} className="flex justify-between gap-4"><span>{item.label}</span><span className="whitespace-nowrap font-semibold tabular-nums text-ok">{formatVnd(-item.amount)}</span></li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className={`${block} grid gap-2`}>
        {subtotalLabel && (
          <>
            <p className="flex justify-between gap-4 text-[0.9375rem]"><span className="text-muted">{subtotalLabel}</span><span className="tabular-nums">{formatVnd(subtotal)}</span></p>
            <p className="flex justify-between gap-4 text-[0.9375rem]"><span className="text-muted">Tổng khuyến mãi</span><span className="tabular-nums text-ok">{formatVnd(-discount)}</span></p>
          </>
        )}
        <p className="flex items-baseline justify-between gap-4">
          <span className="font-semibold">{totalLabel}</span>
          {total === null ? <span className="text-[0.9375rem] text-muted">Chọn địa chỉ nhận</span> : <strong className="whitespace-nowrap text-[1.750rem] leading-tight tabular-nums text-bright">{formatVnd(total)}</strong>}
        </p>
      </div>
      {children}
    </aside>
  );
}
