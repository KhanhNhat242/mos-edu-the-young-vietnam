import type { Metadata } from "next";
import { PaymentsPanel } from "@/components/account/panels";

export const metadata: Metadata = { title: "Lịch sử thanh toán" };

export default function PaymentsPage() {
  return <PaymentsPanel />;
}
