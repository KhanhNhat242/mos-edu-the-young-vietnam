"use client";

import { useCallback, useLayoutEffect, useState } from "react";

/** Trạng thái popup, tự đóng khi rời trang vì Next giữ lại state của trang cũ. */
export function useDialog<T = true>() {
  const [value, setValue] = useState<T | null>(null);
  useLayoutEffect(() => () => setValue(null), []);
  const close = useCallback(() => setValue(null), []);
  return { value, open: setValue, close };
}
