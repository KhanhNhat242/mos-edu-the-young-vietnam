"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App, ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import { useMemo, useSyncExternalStore, type ReactNode } from "react";

/** Token của antd phải là giá trị màu cụ thể: giữ khớp với biến màu trong app/globals.css. */
const createTheme = (scale: number) => ({
  cssVar: { key: "mos-antd" },
  hashed: false,
  token: {
    colorPrimary: "#2563eb",
    colorText: "#0f1f3d",
    colorTextSecondary: "#4d5d7a",
    colorTextPlaceholder: "#5f6f8c",
    colorBorder: "#7d90b0",
    colorError: "#dc2626",
    colorSuccess: "#15803d",
    colorWarning: "#b45309",
    fontFamily: "var(--font-be-vietnam), system-ui, sans-serif",
    fontSize: 16 * scale,
    controlHeight: 48 * scale,
    borderRadius: 12 * scale,
    borderRadiusLG: 16 * scale,
    sizeUnit: 4 * scale,
    sizeStep: 4 * scale,
  },
});

/** antd tính bằng px, nên phóng theo cỡ chữ gốc của trang khi màn hình rộng hơn 1536px. */
const subscribe = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};
const rootScale = () => Math.round((parseFloat(getComputedStyle(document.documentElement).fontSize) / 16) * 20) / 20;

export function Providers({ children }: { children: ReactNode }) {
  const scale = useSyncExternalStore(subscribe, rootScale, () => 1);
  const theme = useMemo(() => createTheme(scale), [scale]);
  return (
    <AntdRegistry layer>
      <ConfigProvider locale={viVN} theme={theme}>
        <App component={false}>{children}</App>
      </ConfigProvider>
    </AntdRegistry>
  );
}
