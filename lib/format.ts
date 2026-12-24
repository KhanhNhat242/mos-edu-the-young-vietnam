import type { IsoDate } from "./types";

const VN_TIME_ZONE = "Asia/Ho_Chi_Minh";
const DAY_MS = 86_400_000;

export function formatVnd(amount: number): string {
  const digits = Math.abs(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${amount < 0 ? "−" : ""}${digits}đ`;
}

export function formatDate(iso: IsoDate): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function toVnIsoDate(timestamp: number): IsoDate {
  return new Intl.DateTimeFormat("en-CA", { timeZone: VN_TIME_ZONE }).format(timestamp);
}

export function formatDateTime(timestamp: number): string {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: VN_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(timestamp);
  return `${formatDate(toVnIsoDate(timestamp))} ${time}`;
}

export function addDays(iso: IsoDate, days: number): IsoDate {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

/** Số ngày lịch từ `from` đến `to`. */
export function daysBetween(from: IsoDate, to: IsoDate): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);
}

export function vnTimestamp(date: IsoDate, time: string): number {
  return Date.parse(`${date}T${time}:00+07:00`);
}

/**
 * Dính các từ cuối bằng khoảng trắng không ngắt để dòng cuối không bao giờ còn đúng một chữ.
 */
export function nw(text: string): string {
  const words = text.split(" ");
  if (words.length < 3) return text;
  const keep = words.length < 6 ? 2 : 3;
  return `${words.slice(0, -keep).join(" ")} ${words.slice(-keep).join("\u00A0")}`.trim();
}
