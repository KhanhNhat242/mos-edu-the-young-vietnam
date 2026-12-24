"use client";

import { useEffect } from "react";

/** Nội dung trang hiện sau khi trình duyệt đã tìm mục neo, nên khi mở thẳng địa chỉ có #muc phải tự cuộn tới. */
export function HashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}
