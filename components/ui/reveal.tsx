"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Effect = "up" | "left" | "right" | "blur";

/** Hiện dần khi cuộn tới, dùng data-reveal có sẵn trong globals.css. */
export function Reveal({ effect = "up", delay = 0, className, children }: { effect?: Effect; delay?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-revealed");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal={effect} className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
