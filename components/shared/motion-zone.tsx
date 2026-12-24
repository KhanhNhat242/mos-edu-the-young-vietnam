"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

let paused = false;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
const toggle = () => {
  paused = !paused;
  listeners.forEach((listener) => listener());
};

/** Khung dải tự chạy. Một nút dừng dùng chung cho mọi dải trên trang (WCAG 2.2.2); rê chuột hoặc focus cũng dừng. */
export function MotionZone({ label, className = "", buttonClass, children }: { label: string; className?: string; buttonClass: string; children: ReactNode }) {
  const stopped = useSyncExternalStore(subscribe, () => paused, () => false);
  return (
    <div className="relative min-w-0">
      <div className={`run-zone overflow-hidden ${className}`} data-paused={stopped || undefined} tabIndex={0} role="group" aria-label={label}>{children}</div>
      <button type="button" onClick={toggle} aria-label={stopped ? "Cho các dải ảnh chạy tiếp" : "Dừng các dải ảnh đang chạy"} className={`absolute z-10 grid size-11 place-items-center rounded-xl border border-line bg-white text-brand transition-colors hover:bg-mist motion-reduce:hidden ${buttonClass}`}>
        <Icon name={stopped ? "play" : "pause"} className="size-4.5" />
      </button>
    </div>
  );
}
