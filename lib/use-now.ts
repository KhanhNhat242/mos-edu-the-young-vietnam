"use client";

import { useSyncExternalStore } from "react";

let current = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

const readClock = () => Math.floor(Date.now() / 1000) * 1000;

function tick() {
  current = readClock();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    timer = setInterval(tick, 1000);
    queueMicrotask(tick);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) clearInterval(timer);
  };
}

/** Có giá trị ngay lần hiển thị đầu ở trình duyệt, để bảng không trống rồi mới đầy và làm trang nhảy. */
const snapshot = () => (current ||= readClock());

/** Thời gian hiện tại (ms), cập nhật mỗi giây. Trả về 0 khi chưa chạy ở trình duyệt. */
export function useNow(): number {
  return useSyncExternalStore(subscribe, snapshot, () => 0);
}

/** Như useNow nhưng chỉ render lại khi sang phút mới. */
export function useMinute(): number {
  return useSyncExternalStore(subscribe, () => Math.floor(snapshot() / 60_000) * 60_000, () => 0);
}
